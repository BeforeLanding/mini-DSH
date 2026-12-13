import unittest
from dataclasses import asdict, replace
import json
from pathlib import Path
import subprocess
import sys

from evidence_decision import Evidence, decide


class EvidenceDecisionTest(unittest.TestCase):
    def setUp(self):
        self.ready = Evidence(True, True, True, True, True, False, False)

    def test_stop_requires_every_positive_observation_and_no_conflict(self):
        self.assertEqual(decide(self.ready), {
            "action": "STOP_CANDIDATE", "reason": "current-reproduction-evidence",
        })
        expected = {
            "candidate_observed": "CONTINUE", "stable_boundary": "ABSTAIN",
            "version_bound_pass": "VERIFY", "red_to_green": "VERIFY",
            "requirement_check_attested": "VERIFY", "unresolved_failure": "REVIEW",
            "coverage_gap": "VERIFY",
        }
        for field, action in expected.items():
            with self.subTest(field=field):
                changed = replace(self.ready, **{field: not getattr(self.ready, field)})
                self.assertEqual(decide(changed)["action"], action)

    def test_true_like_values_are_rejected(self):
        with self.assertRaises(ValueError):
            replace(self.ready, requirement_check_attested=1)

    def test_cli_matches_the_rule_without_echoing_invalid_input(self):
        command = [sys.executable, "-B", str(Path(__file__).with_name("evidence_decision.py"))]
        payload = asdict(self.ready)
        valid = subprocess.run(command, input=json.dumps(payload), text=True, capture_output=True, check=True)
        self.assertEqual(json.loads(valid.stdout), decide(self.ready))
        invalid = subprocess.run(command, input=json.dumps(payload | {"extra": "synthetic-private-text"}),
                                 text=True, capture_output=True)
        self.assertEqual(invalid.returncode, 2)
        self.assertEqual(invalid.stdout, "")
        self.assertNotIn("synthetic-private-text", invalid.stderr)

    def test_targeted_alignment_check_distinguishes_weak_and_real_fixes(self):
        # Matplotlib-inspired synthetic fixture. Third party test code is not copied.
        def old_helper(mode, length, span):
            return span - length if mode == "bottom" else 0

        def corrected_helper(mode, length, span):
            return 0 if mode == "bottom" else span - length

        def targeted(helper, horizontal, vertical):
            for length, span in ((1, 5), (3, 8), (4, 4)):
                for mode, expected in (("bottom", 0), ("top", span - length)):
                    if not all(function(mode, length, span) == expected
                               for function in (helper, horizontal, vertical)):
                        return False
            return True

        def caller_only(mode, length, span):
            return old_helper("top" if mode == "bottom" else "bottom", length, span)

        def old_symmetry_smoke(helper):
            return helper("bottom", 4, 4) == helper("top", 4, 4) == 0

        self.assertTrue(old_symmetry_smoke(old_helper))
        self.assertTrue(old_symmetry_smoke(corrected_helper))
        self.assertTrue(caller_only("bottom", 1, 5) == 0)
        self.assertFalse(targeted(old_helper, caller_only, old_helper))
        self.assertFalse(targeted(old_helper, old_helper, old_helper))
        self.assertTrue(targeted(corrected_helper, corrected_helper, corrected_helper))
        # A changed checker can go green without repairing the behavior it claims.
        weakened = replace(self.ready, requirement_check_attested=False)
        self.assertEqual(decide(weakened)["reason"], "requirement-check-unattested")


if __name__ == "__main__":
    unittest.main()
