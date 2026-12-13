#!/usr/bin/env python3
"""Measure historical SWE development tails and replay the prefix-only policy."""

import argparse
from collections import Counter
import hashlib
from importlib import import_module
import json
import math
from pathlib import Path
import re

from evidence_decision import Evidence, POLICY_VERSION, decide


history = import_module("analyze-shadow-stop")
CASES = {"matplotlib__matplotlib-24570", "scikit-learn__scikit-learn-10297"}
PRICE_KEYS = ("inputUsdPerMillion", "cachedInputUsdPerMillion", "outputUsdPerMillion")
TAIL_KEYS = (
    "provider_tokens", "provider_input_tokens", "cache_read_tokens", "summary_tokens",
    "model_starts", "main_model_starts", "tool_starts", "native_reads",
    "repeat_native_reads", "repeat_tool_starts", "repeated_result", "first_seen_result",
    "verification_exited", "reported_green", "reported_failed", "git_tool",
    "checks_tool", "search_tool",
)


def tool_category(call):
    name = call.get("name")
    if name in {"search", "grep", "glob"}:
        return "search_tool"
    if name != "bash":
        return None
    command = (call.get("arguments") or {}).get("command")
    if not isinstance(command, str):
        return None
    if re.search(r"\bgit\s", command):
        return "git_tool"
    if re.search(r"\b(pytest|unittest)\b|\b(pnpm|npm)\s+test\b", command):
        return "checks_tool"
    if re.search(r"\b(rg|grep|find)\s", command):
        return "search_tool"
    return None


class ProgressPrefix(history.Prefix):
    def __init__(self, started_at):
        super().__init__(started_at)
        self.result_fingerprints = set()
        self.actions = Counter()
        self.latest_action = None
        self.first_action = {}
        self.last_first_seen_result_seq = None

    def point(self, event):
        point = super().point(event)
        point.update({key: self.counts[key] for key in TAIL_KEYS if key not in point})
        return point

    def observe(self, event):
        kind, data = event["type"], event["data"]
        if kind == "tool/start":
            category = tool_category(self.calls.get(data["toolCallId"]) or {})
            if category:
                self.counts[category] += 1
        elif kind == "tool/result" and data.get("status") == "completed":
            # Fingerprints stay in memory; commands, paths and results never go to the report.
            signature = json.dumps([data.get("name"), data.get("isError"), data.get("content")],
                                   sort_keys=True).encode()
            digest = hashlib.sha256(signature).digest()
            if digest in self.result_fingerprints:
                self.counts["repeated_result"] += 1
            else:
                self.counts["first_seen_result"] += 1
                self.last_first_seen_result_seq = event["seq"]
            self.result_fingerprints.add(digest)
        super().observe(event)

    def consider_stop(self, event):
        changed = {path: state for path, state in self.current.items() if state != self.base[path]}
        check = self.recent_check
        current_check = check is not None and check.revision == len(self.edits)
        same_revision = [prior for prior in self.checks if prior.revision == len(self.edits)]
        fresh_scope = bool(
            changed and current_check and check.versions and not self.invalidated
            and all(state and check.versions.get(path) == (state[0], state[2])
                    for path, state in changed.items())
        )
        version_bound_pass = bool(fresh_scope and check.command and check.outcome == 0)
        unresolved_failure = bool(
            not self.invalidated and current_check
            and any(prior.command and prior.outcome == 1 and prior.versions
                    and not any(later.command == prior.command and later.versions == prior.versions
                                and later.outcome == 0 for later in same_revision[index + 1:])
                    for index, prior in enumerate(same_revision))
        )
        red_to_green = bool(
            version_bound_pass and any(
                prior.outcome == 1 and prior.command == check.command
                and prior.revision < check.revision and prior.versions
                and prior.versions.keys() == check.versions.keys()
                and any(prior.versions[path] != check.versions[path] for path in changed)
                for prior in self.checks
            )
        )
        evidence = Evidence(
            candidate_observed=bool(changed),
            stable_boundary=not (self.running_requests or self.pending_tools or self.changes or self.starting_checks),
            version_bound_pass=version_bound_pass,
            red_to_green=red_to_green,
            requirement_check_attested=False,  # The historical corpus has no attestation event.
            unresolved_failure=unresolved_failure,
            coverage_gap=bool(current_check and check.outcome == 0 and (not fresh_scope or not check.command)),
        )
        result = decide(evidence)
        self.actions[result["action"]] += 1
        self.latest_action = result | {
            "seq": event["seq"],
            "last_native_edit_seq": self.edits[-1][0]["seq"] if self.edits else None,
            "last_first_seen_result_seq": self.last_first_seen_result_seq,
            "budget_notice_level": self.last_budget_level,
        }
        self.first_action.setdefault(result["action"], self.latest_action)


def frozen_prices(root):
    manifest = root / "manifest.json"
    contents = manifest.read_bytes()
    expected = {
        name: digest for digest, name in
        (line.split(maxsplit=1) for line in (root / "SHA256SUMS").read_text().splitlines())
    }.get(manifest.name)
    if expected != hashlib.sha256(contents).hexdigest():
        raise ValueError("Frozen manifest checksum mismatch")
    prices = json.loads(contents)["prices"]
    if prices["currency"] != "USD" or any(type(prices[k]) not in {float, int} or not math.isfinite(prices[k])
                                           or prices[k] < 0 for k in PRICE_KEYS):
        raise ValueError("Invalid frozen prices")
    return tuple(prices[key] for key in PRICE_KEYS)


def add_cost(suffix, prices):
    if suffix is None:
        return None
    inputs, cache, total = (suffix[key] for key in ("provider_input_tokens", "cache_read_tokens", "provider_tokens"))
    if None in (inputs, cache, total) or not 0 <= cache <= inputs <= total:
        return suffix | {"estimated_usd": None}
    uncached_price, cached_price, output_price = prices
    cost = ((inputs - cache) * uncached_price + cache * cached_price + (total - inputs) * output_price) / 1_000_000
    return suffix | {"estimated_usd": round(cost, 10)}


def replay(root, episode, resolved, prices):
    prefix, finish, last_seq = None, None, 0
    for event in history.json_lines(history.child(root, episode["eventsPath"])):
        if event["seq"] <= last_seq or finish is not None:
            raise ValueError("Unexpected event order")
        last_seq = event["seq"]
        if event["type"] == "run/start":
            if prefix is not None:
                raise ValueError("Expected one run per episode")
            prefix = ProgressPrefix(event["at"])
        if prefix is not None:
            prefix.observe(event)
        if event["type"] == "run/finish":
            finish = event
    if prefix is None or finish is None:
        raise ValueError("Missing run bounds")

    # Offline joins are deliberately outside the streaming observation path.
    final = history.final_versions(root, episode)
    first_match, _ = history.offline_edit_labels(prefix, final)
    terminal = prefix.point(finish)
    complete_usage = (
        prefix.complete_usage() and terminal["provider_input_tokens"] == episode["inputTokens"]
        and terminal["provider_tokens"] == episode["inputTokens"] + episode["outputTokens"]
    )
    complete_cache = (prefix.counts["cache_usage_events"] == prefix.counts["model_starts"]
                      and terminal["cache_read_tokens"] == episode["cacheReadTokens"])
    anchor = {"first_content_match": first_match, "first_review_notice": prefix.first_review}
    suffix = {name: add_cost(history.remaining(point, terminal, complete_usage, complete_cache), prices)
              for name, point in anchor.items()}
    return {"task_id": episode["instanceId"], "arm": episode["armId"], "official_final_resolved": resolved,
            "observed_content_match": first_match is not None, "points": anchor, "suffix": suffix,
            "action_counts": dict(prefix.actions), "latest_action": prefix.latest_action,
            "first_action": prefix.first_action}


def distribution(values):
    ordered = sorted(value for value in values if value is not None)
    if not ordered:
        return {"known": 0, "p50": None, "p90": None, "p95": None}
    return {"known": len(ordered), **{
        label: ordered[math.ceil(fraction * len(ordered)) - 1]
        for label, fraction in (("p50", 0.5), ("p90", 0.9), ("p95", 0.95))
    }}


def summarize(group):
    measured = [row["suffix"]["first_content_match"] for row in group if row["observed_content_match"]]
    cache_measured = [suffix for suffix in measured
                      if suffix["cache_read_tokens"] is not None and suffix["provider_input_tokens"] is not None]
    total_cache = sum(suffix["cache_read_tokens"] for suffix in cache_measured)
    total_input = sum(suffix["provider_input_tokens"] for suffix in cache_measured)
    actions = Counter()
    for row in group:
        actions.update(row["action_counts"])
    return {
        "episodes": len(group), "known_matching_anchor": len(measured),
        "positive_token_suffix": sum(suffix["provider_tokens"] is not None and suffix["provider_tokens"] > 0
                                     for suffix in measured),
        "weighted_cache_share": total_cache / total_input if total_input else None,
        "cache_complete_suffixes": len(cache_measured), "prefix_actions": dict(actions),
        "episodes_with_stop_suggestion": sum("STOP_CANDIDATE" in row["first_action"] for row in group),
        "latest_action_counts": dict(Counter(row["latest_action"]["action"] if row["latest_action"] else "ABSTAIN"
                                             for row in group)),
        "tail_distributions": {key: distribution(suffix[key] for suffix in measured)
                               for key in (*TAIL_KEYS, "estimated_usd")},
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("evidence", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    root, output = args.evidence.resolve(strict=True), args.output.resolve()
    if output.is_relative_to(root) or output.exists():
        parser.error("Output must be a new file outside the evidence root")
    history.verify_frozen(root)
    prices = frozen_prices(root)
    runs = [row for row in history.json_lines(root / "runs.jsonl") if row["armId"] in history.ARMS]
    scores = [row for row in json.loads((root / "scores.json").read_text())["results"] if row["armId"] in history.ARMS]
    outcomes = {(row["armId"], row["instanceId"]): row["resolved"] for row in scores}
    keys = {(row["armId"], row["instanceId"]) for row in runs}
    task_sets = [{task for row_arm, task in keys if row_arm == arm} for arm in history.ARMS]
    if not (len(runs) == len(scores) == len(keys) == len(outcomes) == 180 and keys == outcomes.keys()
            and len(task_sets[0]) == 90 and task_sets[0] == task_sets[1]
            and all(history.PUBLIC_TASK_ID.fullmatch(task) for _, task in keys)
            and all(type(resolved) is bool for resolved in outcomes.values())):
        raise ValueError("Expected complete historical development cohort")
    rows = [replay(root, run, outcomes[run["armId"], run["instanceId"]], prices) for run in runs]
    summary = {}
    for arm in history.ARMS:
        group = [row for row in rows if row["arm"] == arm]
        summary[arm] = {"all": summarize(group), **{
            label: summarize([row for row in group if row["official_final_resolved"] == resolved])
            for resolved, label in ((True, "passed"), (False, "failed"))
        }}
    payload = {"policy": POLICY_VERSION, "cohort": "exposed-development", "summary": summary,
               "cases": [row for row in rows if row["task_id"] in CASES]}
    with output.open("x", encoding="utf-8") as target:
        json.dump(payload, target, indent=2)
        target.write("\n")


if __name__ == "__main__":
    main()
