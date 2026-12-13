"""Synthetic boundary tests for the two-pass offline stop analysis."""

import importlib.util
import json
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory
import unittest


spec = importlib.util.spec_from_file_location("shadow_stop", Path(__file__).with_name("analyze-shadow-stop.py"))
shadow_stop = importlib.util.module_from_spec(spec)
sys.modules[spec.name] = shadow_stop
spec.loader.exec_module(shadow_stop)

BEFORE, AFTER, THIRD = "a" * 64, "b" * 64, "c" * 64
FILE, LOCATION = "example.py", "fixture/example.py"
TIMESTAMP = "2026-11-01T00:00:00Z"


def record(events, kind, data):
    events.append({"type": kind, "data": data, "seq": len(events) + 1, "at": TIMESTAMP})


def edit(events, before, after):
    token = str(len(events))
    record(events, "file/change", {"changeId": token, "path": FILE,
                                    "before": {"hash": before, "location": LOCATION},
                                    "after": {"hash": after, "location": LOCATION}})
    record(events, "file/change-result", {"changeId": token, "status": "applied"})


def verify(events, at, exit_code, command="python -m pytest tests.py", also_pending=False, final_hash=None):
    token = str(len(events))
    calls = [{"id": token, "name": "bash"}]
    if also_pending:
        calls.append({"id": token + "-next", "name": "read_file"})
    record(events, "assistant/tool_calls", {"toolCalls": calls})
    record(events, "tool/start", {"toolCallId": token})
    record(events, "verification/start", {"verificationId": token, "toolCallId": token,
                                           "command": command,
                                           "files": [{"path": FILE, "hash": at, "location": LOCATION}]})
    record(events, "verification/result", {"verificationId": token,
                                            "commandResult": {"status": "exited", "exitCode": exit_code},
                                            "files": [{"path": FILE, "hash": final_hash or at, "location": LOCATION}]})
    record(events, "tool/result", {"toolCallId": token, "status": "completed", "isError": exit_code != 0})
    return token


def replay(events):
    prefix = shadow_stop.Prefix(TIMESTAMP)
    for event in events:
        prefix.observe(event)
    return prefix


class ShadowRulesTest(unittest.TestCase):
    def test_pipeline_is_only_an_optimistic_stop(self):
        events = []
        edit(events, BEFORE, AFTER)
        verify(events, AFTER, 0, "python -m pytest tests.py | tail")
        self.assertEqual(list(replay(events).stops), ["reported_green"])

    def test_waits_for_the_full_tool_batch(self):
        events = []
        edit(events, BEFORE, AFTER)
        tool_id = verify(events, AFTER, 0, also_pending=True)
        self.assertEqual(replay(events).stops, {})
        record(events, "tool/result", {"toolCallId": tool_id + "-next", "status": "completed"})
        self.assertEqual(replay(events).stops["fresh_direct_check"][0]["seq"], len(events))

    def test_refuses_a_verification_that_changes_the_tested_file(self):
        events = []
        edit(events, BEFORE, AFTER)
        verify(events, AFTER, 0, final_hash=THIRD)
        self.assertEqual(list(replay(events).stops), ["reported_green"])

    def test_red_green_uses_earlier_evidence_and_does_not_depend_on_final_label(self):
        events = []
        verify(events, BEFORE, 1)
        edit(events, BEFORE, AFTER)
        verify(events, AFTER, 0)
        prefix = replay(events)
        self.assertIn("reproduced_then_passed", prefix.stops)
        stop, versions = prefix.stops["reproduced_then_passed"]
        self.assertEqual(stop["seq"], len(events))
        self.assertEqual(shadow_stop.relation(versions, {FILE: AFTER}), "final_native_content_match")
        self.assertEqual(shadow_stop.relation(versions, {FILE: THIRD}), "different_native_content")
        self.assertIs(shadow_stop.offline_edit_labels(prefix, {"different.py": AFTER})[0], None)
        self.assertEqual(prefix.stops["reproduced_then_passed"][0], stop)

    def test_reports_a_later_change_to_final_equivalent_native_content(self):
        events = []
        edit(events, BEFORE, AFTER)
        edit(events, AFTER, THIRD)
        edit(events, THIRD, AFTER)
        first, lost = shadow_stop.offline_edit_labels(replay(events), {FILE: AFTER})
        self.assertEqual((first["seq"], lost), (2, 1))

    def test_missing_submission_is_unknown(self):
        with TemporaryDirectory() as root:
            self.assertIsNone(shadow_stop.final_versions(Path(root), {"patchPath": "patch.diff"}))

    def test_final_content_is_only_labeled_after_index_reproduces_submission(self):
        with TemporaryDirectory() as root:
            root = Path(root).resolve()
            workspace = root / "workspace"
            workspace.mkdir()

            def git(*args):
                return subprocess.run(["git", "-C", str(workspace), *args], check=True, capture_output=True).stdout

            git("init", "-q")
            git("config", "core.autocrlf", "false")
            file = workspace / FILE
            file.write_bytes(b"before\n")
            git("add", FILE)
            git("-c", "user.name=Offline experiment", "-c", "user.email=fixture@example.invalid",
                "-c", "commit.gpgSign=false", "commit", "-qm", "fixture base")
            base = git("rev-parse", "HEAD").decode().strip()
            file.write_bytes(b"after\n")
            git("add", FILE)
            (root / "patch.diff").write_bytes(git("diff", "--cached", "--binary", base, "--"))
            (root / "episode.json").write_text(json.dumps({"workspace": "workspace", "container": {"patchBase": base}}))
            episode = {"patchPath": "patch.diff"}
            self.assertEqual(shadow_stop.final_versions(root, episode), {
                FILE: "7b9a72466d3960eb2aacccfc848939453490db0678bd4725def3f789b891c919",
            })
            file.write_bytes(b"different\n")
            git("add", FILE)
            self.assertIsNone(shadow_stop.final_versions(root, episode))


if __name__ == "__main__":
    unittest.main()
