import importlib
import unittest

from evidence_decision import POLICY_VERSION


progress = importlib.import_module("analyze-progress")
AT = "2026-11-01T00:00:00+00:00"


def event(seq, kind, data):
    return {"seq": seq, "at": AT, "type": kind, "data": data}


class ProgressAnalysisTest(unittest.TestCase):
    def test_exact_repeat_and_changed_result_are_independent(self):
        prefix = progress.ProgressPrefix(AT)
        for index, content in enumerate(("one", "two", "two")):
            call_id = str(index)
            call = {"id": call_id, "name": "read_file", "arguments": {"path": "fixture.py"}}
            prefix.observe(event(3 * index + 1, "assistant/tool_calls", {"toolCalls": [call]}))
            prefix.observe(event(3 * index + 2, "tool/start", {"toolCallId": call_id}))
            prefix.observe(event(3 * index + 3, "tool/result", {"toolCallId": call_id, "name": "read_file",
                                                                 "status": "completed", "content": content}))
        self.assertEqual(prefix.counts["repeat_tool_starts"], 2)
        self.assertEqual(prefix.counts["first_seen_result"], 2)
        self.assertEqual(prefix.counts["repeated_result"], 1)
        self.assertEqual(prefix.latest_action["last_first_seen_result_seq"], 6)
        self.assertEqual(prefix.latest_action["action"], "CONTINUE")
        self.assertNotIn("fixture.py", repr(prefix.latest_action))

    def test_cost_uses_cache_specific_rate_and_preserves_unknown(self):
        rates = (0.3, 0.006, 1.2)
        usage = {"provider_input_tokens": 1_000_000, "cache_read_tokens": 500_000, "provider_tokens": 1_100_000}
        self.assertAlmostEqual(progress.add_cost(usage, rates)["estimated_usd"], 0.273)
        self.assertIsNone(progress.add_cost(usage | {"cache_read_tokens": None}, rates)["estimated_usd"])

    def test_quantiles_keep_a_known_zero_and_exclude_missing(self):
        self.assertEqual(progress.distribution([None, 0, 100, 50]), {"known": 3, "p50": 50, "p90": 100, "p95": 100})
        self.assertEqual(progress.distribution([None]), {"known": 0, "p50": None, "p90": None, "p95": None})

    def test_waiting_for_tools_is_not_classified_as_progress(self):
        prefix = progress.ProgressPrefix(AT)
        prefix.observe(event(1, "assistant/tool_calls", {"toolCalls": [{"id": "pending"}]}))
        prefix.observe(event(2, "assistant/message", {"content": "done"}))
        self.assertEqual(prefix.latest_action["reason"], "unsettled-boundary")
        self.assertEqual(POLICY_VERSION, "evidence-progress-v1")


if __name__ == "__main__":
    unittest.main()
