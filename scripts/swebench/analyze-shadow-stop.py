#!/usr/bin/env python3
"""Compare fixed shadow-stop rules on the already exposed SWE final batch."""

import argparse
import hashlib
import json
import os
from collections import Counter
from dataclasses import dataclass, field
from datetime import datetime
from pathlib import Path, PurePosixPath
import re
import shlex
import subprocess


ARMS = ("full", "minimal")
RULES = ("reported_green", "fresh_direct_check", "reproduced_then_passed")
READ_ONLY_TOOLS = {"read_file", "list_files", "grep", "glob", "search", "project_context",
                   "read_history", "read_tool_result", "task_report", "task_verify"}
SHA256 = re.compile(r"[0-9a-f]{64}\Z")
PUBLIC_TASK_ID = re.compile(r"[A-Za-z0-9_.-]+__[A-Za-z0-9_.-]+-\d+\Z")
SUMMARY_EVENTS = {"context/summary-start", "context/summary-end", "context/summary"}
OBSERVATION_BOUNDARIES = {"tool/result", "assistant/message"}
STOP_REASONS = {"completed", "cancelled", "token_budget", "max_steps", "max_tool_calls", "time_budget",
                "timeout", "request_timeout", "approval_timeout", "context_overflow", "error"}


def json_lines(path):
    with path.open(encoding="utf-8") as source:
        for line in source:
            yield json.loads(line)


def child(root, name):
    candidate = (root / name).resolve()
    if not candidate.is_relative_to(root):
        raise ValueError("Evidence path outside root")
    return candidate


def versions(files):
    result = {}
    for item in files:
        if item.get("error") or not SHA256.fullmatch(item.get("hash") or ""):
            return None
        if item["path"] in result:
            return None
        result[item["path"]] = (item["hash"], item.get("location"))
    return result or None


def direct_check(command):
    # The accepted subset deliberately excludes Shell composition and substitutions.
    if not command or re.search(r"[\r\n|&;<>`$()]", command):
        return None
    try:
        words = tuple(shlex.split(command))
    except ValueError:
        return None
    signatures = (("pytest",), ("python", "-m", "pytest"), ("python3", "-m", "pytest"),
                  ("npm", "test"), ("pnpm", "test"), ("node", "--test"))
    return words if any(words[:len(signature)] == signature for signature in signatures) else None


def snapshot(data):
    if not data:
        return None
    return (data.get("hash"), data.get("mode"), data.get("location"))


def seconds(start, end):
    return round((datetime.fromisoformat(end) - datetime.fromisoformat(start)).total_seconds(), 3)


@dataclass
class Check:
    outcome: int
    tool: str
    command: tuple[str, ...] | None
    versions: dict | None
    revision: int


@dataclass
class Prefix:
    """Only prefix information belongs here. Final-patch labels are joined later."""

    started_at: str
    counts: Counter = field(default_factory=Counter)
    calls: dict = field(default_factory=dict)
    pending_tools: set = field(default_factory=set)
    attempted_requests: set = field(default_factory=set)
    accounted_requests: set = field(default_factory=set)
    running_requests: set = field(default_factory=set)
    changes: dict = field(default_factory=dict)
    starting_checks: dict = field(default_factory=dict)
    current: dict = field(default_factory=dict)
    base: dict = field(default_factory=dict)
    reads: set = field(default_factory=set)
    tool_signatures: set = field(default_factory=set)
    checks: list = field(default_factory=list)
    edits: list = field(default_factory=list)
    recent_check: Check | None = None
    first_read: dict | None = None
    first_green: dict | None = None
    first_review: dict | None = None
    first_budget_notice: dict | None = None
    summary_open: bool = False
    usage_missing: bool = False
    last_budget_level: int | None = None
    last_edit_request: int | None = None
    invalidated: bool = False
    stops: dict = field(default_factory=dict)

    def point(self, event):
        return {
            "seq": event["seq"], "elapsed_s": seconds(self.started_at, event["at"]),
            "model_starts": self.counts["model_starts"], "main_model_starts": self.counts["main_model_starts"],
            "tool_starts": self.counts["tool_starts"], "provider_tokens": self.counts["provider_tokens"],
            "cache_read_tokens": self.counts["cache_read_tokens"], "provider_input_tokens": self.counts["provider_input_tokens"],
            "compactions_applied": self.counts["compactions_applied"], "summary_tokens": self.counts["summary_tokens"],
            "repeat_tool_starts": self.counts["repeat_tool_starts"], "repeat_native_reads": self.counts["repeat_native_reads"],
            "native_reads": self.counts["native_reads"],
        }

    def verification(self, event):
        data = event["data"]
        start = self.starting_checks.pop(data["verificationId"], None)
        outcome = data.get("commandResult", {})
        if not start or outcome.get("status") != "exited" or outcome.get("timedOut") or outcome.get("cancelled"):
            self.recent_check = None
            return
        before, after = versions(start.get("files", [])), versions(data.get("files", []))
        argv = direct_check(start.get("command"))
        bound_versions = after if before is not None and before == after else None
        check = Check(outcome.get("exitCode", -1), start.get("toolCallId", ""), argv,
                      bound_versions, len(self.edits))
        self.checks.append(check)
        self.recent_check = check
        self.counts["verification_exited"] += 1
        if check.outcome == 0:
            self.counts["reported_green"] += 1
            self.first_green = self.first_green or self.point(event)
            if not argv:
                self.counts["green_without_direct_exit_proof"] += 1
        else:
            self.counts["reported_failed"] += 1

    def observe(self, event):
        kind, data = event["type"], event["data"]
        if kind == "model/start":
            self.running_requests.add(data["requestId"])
            self.attempted_requests.add(data["requestId"])
            self.counts["model_starts"] += 1
            self.counts["main_model_starts"] += not self.summary_open
        elif kind in {"model/end", "model/rejected"}:
            self.running_requests.discard(data["requestId"])
        elif kind == "model/usage":
            self.counts["usage_events"] += 1
            self.accounted_requests.add(data["requestId"])
            usage = data["usage"]
            if usage["source"] == "provider" and not usage.get("uncertain"):
                self.counts["provider_tokens"] += usage["totalTokens"]
                self.counts["provider_input_tokens"] += usage["inputTokens"]
                if "cacheReadTokens" in usage:
                    self.counts["cache_read_tokens"] += usage["cacheReadTokens"]
                    self.counts["cache_usage_events"] += 1
                if self.summary_open:
                    self.counts["summary_tokens"] += usage["totalTokens"]
            else:
                self.usage_missing = True
        elif kind == "assistant/tool_calls":
            for call in data.get("toolCalls", []):
                self.calls[call["id"]] = call
                self.pending_tools.add(call["id"])
        elif kind == "tool/start":
            self.counts["tool_starts"] += 1
            call = self.calls.get(data["toolCallId"])
            if call:
                signature = (call["name"], json.dumps(call.get("arguments"), sort_keys=True))
                self.counts["repeat_tool_starts"] += signature in self.tool_signatures
                self.tool_signatures.add(signature)
                if call["name"] not in READ_ONLY_TOOLS:
                    self.invalidated = True
        elif kind == "tool/result":
            tool_id = data["toolCallId"]
            self.pending_tools.discard(tool_id)
            call = self.calls.get(tool_id)
            if call and call["name"] == "read_file" and not data.get("isError") and data.get("status") == "completed":
                self.first_read = self.first_read or self.point(event)
                file = (call.get("arguments") or {}).get("path")
                if isinstance(file, str):
                    self.counts["repeat_native_reads"] += file in self.reads
                    self.counts["native_reads"] += 1
                    self.reads.add(file)
            check = self.recent_check
            if check and check.tool == tool_id and check.outcome == 0 and check.versions and check.command:
                self.invalidated = False
        elif kind == "file/change":
            self.changes[data["changeId"]] = data
        elif kind == "file/observed":
            latest = self.current.get(data["path"])
            if latest and data["hash"] != latest[0]:
                self.invalidated = True
        elif kind == "file/change-result":
            change = self.changes.pop(data["changeId"], None)
            if change and data["status"] == "applied":
                before, after = snapshot(change.get("before")), snapshot(change.get("after"))
                if before != after:
                    file = change["path"]
                    self.base.setdefault(file, before)
                    self.current[file] = after
                    self.edits.append((self.point(event), file, after))
                    last_edit_request = self.last_edit_request or 0
                    gap = self.counts["main_model_starts"] - last_edit_request
                    self.counts["longest_edit_gap"] = max(self.counts["longest_edit_gap"], gap)
                    self.last_edit_request = self.counts["main_model_starts"]
        elif kind == "verification/start":
            self.starting_checks[data["verificationId"]] = data
        elif kind == "verification/result":
            self.verification(event)
        elif kind in SUMMARY_EVENTS:
            self.counts["compactions_applied"] += kind == "context/summary"
            if kind != "context/summary":
                self.summary_open = kind == "context/summary-start"
        elif kind == "user/message" and data.get("content", "").startswith("[harness budget]"):
            self.first_budget_notice = self.first_budget_notice or self.point(event)
            self.counts["budget_notices"] += 1
            level = re.match(r"\[harness budget\] level=(\d+)", data["content"])
            self.last_budget_level = int(level.group(1)) if level else self.last_budget_level
        elif kind == "user/message" and data.get("content", "").startswith("[harness check:review]"):
            self.first_review = self.first_review or self.point(event)
        if kind in OBSERVATION_BOUNDARIES:
            self.consider_stop(event)

    def consider_stop(self, event):
        check = self.recent_check
        if (self.running_requests or self.pending_tools or self.changes or self.starting_checks
                or not check or check.outcome != 0 or not self.edits or check.revision != len(self.edits)):
            return
        changed = {path: state for path, state in self.current.items() if state != self.base[path]}
        if not changed:
            return
        point = self.point(event) | {"recent_budget_level": self.last_budget_level}
        self.stops.setdefault("reported_green", (point, changed))
        if self.invalidated or not check.command or not check.versions:
            return
        if not all(state and path in check.versions and check.versions[path] == (state[0], state[2])
                   for path, state in changed.items()):
            return
        if any(prior.outcome != 0 and prior.revision == check.revision for prior in self.checks):
            return
        self.stops.setdefault("fresh_direct_check", (point, changed))
        # A version change between a failed and passing invocation makes the check
        # more discriminating without pretending its specification coverage is known.
        if any(prior.outcome == 1 and prior.command == check.command
               and prior.revision < check.revision and prior.versions
               and prior.versions.keys() == check.versions.keys()
               and any(prior.versions[path] != check.versions[path] for path in changed)
               for prior in self.checks):
            self.stops.setdefault("reproduced_then_passed", (point, changed))

    def complete_usage(self):
        return (not self.usage_missing and self.attempted_requests == self.accounted_requests
                and self.counts["model_starts"] == self.counts["usage_events"] == len(self.attempted_requests))


def git(workspace, *args):
    env = dict(os.environ, GIT_OPTIONAL_LOCKS="0", GIT_TERMINAL_PROMPT="0")
    return subprocess.run(["git", "-C", str(workspace), "-c", "core.fsmonitor=false", *args],
                          capture_output=True, check=True, timeout=20, env=env).stdout


def final_versions(root, episode):
    """Use the historical index only when it reproduces the retained submission bytes."""
    try:
        patch = child(root, episode["patchPath"]).read_bytes()
        if not patch:
            return None
        record = child(root, Path(episode["patchPath"]).parent / "episode.json")
        payload = json.loads(record.read_text(encoding="utf-8"))
        workspace = child(root, payload["workspace"])
        base = payload.get("container", {}).get("patchBase", "")
        if not re.fullmatch("[0-9a-f]{40}", base) or not (workspace / ".git").is_dir():
            return None
        staged = git(workspace, "diff", "--cached", "--binary", "--no-ext-diff", "--no-textconv", base, "--")
        if staged != patch:
            return None
        paths = git(workspace, "diff", "--cached", "--name-only", "--no-renames", "-z", base, "--")
        result = {}
        for raw in paths.split(b"\0")[:-1]:
            name = raw.decode("utf-8")
            if not name or PurePosixPath(name).is_absolute() or ".." in PurePosixPath(name).parts:
                return None
            indexed = git(workspace, "--literal-pathspecs", "ls-files", "--stage", "-z", "--", name)
            if not indexed or not indexed[:6] in {b"100644", b"100755"} or indexed.count(b"\0") != 1:
                # This analysis does not label deletions, submodules, or symlinks as identical.
                return None
            obj = indexed.split(b" ", 2)[1]
            blob = git(workspace, "cat-file", "blob", obj.decode("ascii"))
            result[name] = hashlib.sha256(blob).hexdigest()
        return result or None
    except (FileNotFoundError, UnicodeError, ValueError, subprocess.SubprocessError):
        return None


def relation(current, final):
    if not final or not current or final.keys() != current.keys() or any(state is None for state in current.values()):
        return "unknown"
    return "final_native_content_match" if all(state[0] == final[path] for path, state in current.items()) else "different_native_content"


def offline_edit_labels(prefix, final):
    states, first_match, last_known_match, divergent_after_match = {}, None, None, 0
    for point, file, after in prefix.edits:
        states[file] = after
        changed = {path: state for path, state in states.items() if state != prefix.base[path]}
        matched = relation(changed, final) == "final_native_content_match"
        if matched:
            first_match = first_match or point
            last_known_match = point
        elif last_known_match is not None:
            divergent_after_match += 1
            last_known_match = None
    return first_match, divergent_after_match


def remaining(point, terminal, complete_usage, complete_cache):
    if point is None:
        return None
    result = {key: terminal[key] - point[key] for key in terminal if key not in {"seq", "elapsed_s"}}
    if not complete_usage:
        for key in ("provider_tokens", "provider_input_tokens", "summary_tokens"):
            result[key] = None
    if not complete_usage or not complete_cache:
        result["cache_read_tokens"] = None
    return result


def replay(root, episode, resolved):
    prefix, finish, previous_seq = None, None, 0
    for event in json_lines(child(root, episode["eventsPath"])):
        if event["seq"] <= previous_seq:
            raise ValueError("Evidence event sequence is not increasing")
        previous_seq = event["seq"]
        if event["type"] == "run/start":
            if prefix is not None:
                raise ValueError("Expected one run per episode")
            prefix = Prefix(event["at"])
        if prefix is not None:
            prefix.observe(event)
        if event["type"] == "run/finish":
            finish = event
    if prefix is None or finish is None:
        raise ValueError("Missing run start or terminal event")
    final = final_versions(root, episode)
    first_match, divergent_after_match = offline_edit_labels(prefix, final)
    terminal = prefix.point(finish)
    usage_complete = prefix.complete_usage() and terminal["provider_tokens"] == episode["inputTokens"] + episode["outputTokens"]
    cache_complete = prefix.counts["cache_usage_events"] == prefix.counts["model_starts"]
    last_gap = terminal["main_model_starts"] - (prefix.last_edit_request or 0)
    observed = {
        "first_native_read": prefix.first_read, "first_native_edit": prefix.edits[0][0] if prefix.edits else None,
        "last_native_edit": prefix.edits[-1][0] if prefix.edits else None,
        "first_native_final_content_match": first_match, "post_match_divergences": divergent_after_match,
        "first_reported_green": prefix.first_green, "first_budget_notice": prefix.first_budget_notice,
        "first_review_notice": prefix.first_review,
    }
    suffix = {key: remaining(point, terminal, usage_complete, cache_complete)
              for key, point in observed.items() if key != "post_match_divergences"}
    decisions = {}
    for rule in RULES:
        stop = prefix.stops.get(rule)
        if stop:
            point, candidate = stop
            decisions[rule] = {"candidate": point,
                               "offline_relation": relation(candidate, final),
                               "suffix": remaining(point, terminal, usage_complete, cache_complete)}
        else:
            decisions[rule] = None
    stop_reason = finish["data"]["state"]["status"]
    return {
        "task_id": episode["instanceId"], "arm": episode["armId"], "historical_status": episode["status"],
        "stop_reason": stop_reason if stop_reason in STOP_REASONS else "unknown", "official_final_resolved": resolved,
        "final_regular_file_versions_verified": final is not None, "observed": observed,
        "suffix": suffix, "decisions": decisions, "terminal": terminal,
        "provider_usage_complete": usage_complete, "cache_read_coverage_complete": cache_complete,
        "verification_exited": prefix.counts["verification_exited"],
        "reported_green_with_ambiguous_or_unrecognized_exit": prefix.counts["green_without_direct_exit_proof"],
        "longest_main_request_gap_between_edits": max(last_gap, prefix.counts["longest_edit_gap"]),
    }


def summaries(rows):
    answer = {}
    for arm in ARMS:
        group = [row for row in rows if row["arm"] == arm]
        record = {"episodes": len(group), "known_final_index": sum(row["final_regular_file_versions_verified"] for row in group),
                  "known_first_final_content": sum(row["observed"]["first_native_final_content_match"] is not None for row in group),
                  "post_match_divergences": sum(row["observed"]["post_match_divergences"] for row in group),
                  "rules": {}}
        for rule in RULES:
            buckets = Counter()
            savings = Counter()
            for row in group:
                decision = row["decisions"][rule]
                if decision is None:
                    buckets["abstain"] += 1
                    continue
                kind = decision["offline_relation"]
                if kind == "final_native_content_match":
                    kind = "matched_official_passing_content" if row["official_final_resolved"] else "matched_official_failing_content"
                buckets[kind] += 1
                tokens = decision["suffix"]["provider_tokens"]
                if tokens is not None:
                    savings[kind] += tokens
            record["rules"][rule] = {"outcomes": dict(buckets), "observed_suffix_tokens": dict(savings)}
        answer[arm] = record
    return answer


def verify_frozen(root):
    required = {"runs.jsonl", "scores.json"}
    for line in (root / "SHA256SUMS").read_text(encoding="utf-8").splitlines():
        digest, name = line.split(maxsplit=1)
        if name in required:
            if hashlib.sha256((root / name).read_bytes()).hexdigest() != digest:
                raise ValueError("Frozen run or scoring checksum mismatch")
            required.remove(name)
    if required:
        raise ValueError("Missing frozen run or scoring checksum")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("evidence", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    root, out = args.evidence.resolve(strict=True), args.output.resolve()
    if out.is_relative_to(root) or out.exists():
        parser.error("Output must be a new file outside the evidence root")
    verify_frozen(root)
    episodes = [r for r in json_lines(root / "runs.jsonl") if r["armId"] in ARMS]
    outcomes = [r for r in json.loads((root / "scores.json").read_text(encoding="utf-8"))["results"] if r["armId"] in ARMS]
    scores = {(r["armId"], r["instanceId"]): r["resolved"] for r in outcomes}
    if len(episodes) != 180 or len(outcomes) != 180 or len(scores) != 180:
        raise ValueError("Expected the two arms of the complete historical batch")
    keys = {(episode["armId"], episode["instanceId"]) for episode in episodes}
    if keys != set(scores) or any(not PUBLIC_TASK_ID.fullmatch(task_id) for _arm, task_id in keys):
        raise ValueError("Mismatched run and score keys")
    rows = [replay(root, episode, scores[episode["armId"], episode["instanceId"]])
            for episode in sorted(episodes, key=lambda row: (row["armId"], row["instanceId"]))]
    with out.open("x", encoding="utf-8") as writer:
        json.dump({"design": "shadow-stop-exposed-development-v1", "summaries": summaries(rows), "episodes": rows},
                  writer, ensure_ascii=False, indent=2)
        writer.write("\n")
    print(json.dumps(summaries(rows), indent=2))


if __name__ == "__main__":
    main()
