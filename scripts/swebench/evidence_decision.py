"""Versioned prefix-only policy for offline and opt-in shadow experiments."""

from dataclasses import dataclass
import json
import sys


POLICY_VERSION = "evidence-progress-v1"


@dataclass(frozen=True)
class Evidence:
    candidate_observed: bool
    stable_boundary: bool
    version_bound_pass: bool
    red_to_green: bool
    requirement_check_attested: bool
    unresolved_failure: bool
    coverage_gap: bool

    def __post_init__(self):
        if any(type(value) is not bool for value in vars(self).values()):
            raise ValueError("Evidence fields must be Boolean")


def decide(evidence: Evidence) -> dict[str, str]:
    """Classify only supplied observations. A suggestion never interrupts a run."""
    if not evidence.stable_boundary:
        action, reason = "ABSTAIN", "unsettled-boundary"
    elif not evidence.candidate_observed:
        action, reason = "CONTINUE", "candidate-not-observed"
    elif evidence.unresolved_failure:
        action, reason = "REVIEW", "unresolved-failure"
    elif evidence.coverage_gap:
        action, reason = "VERIFY", "coverage-gap"
    elif not evidence.version_bound_pass:
        action, reason = "VERIFY", "version-bound-pass-missing"
    elif not evidence.requirement_check_attested:
        action, reason = "VERIFY", "requirement-check-unattested"
    elif not evidence.red_to_green:
        action, reason = "VERIFY", "reproduction-transition-unobserved"
    else:
        action, reason = "STOP_CANDIDATE", "current-reproduction-evidence"
    return {"action": action, "reason": reason}


def main() -> int:
    try:
        # Bound the simple process boundary before decoding and never echo its input.
        source = sys.stdin.buffer.read(4097)
        if len(source) > 4096:
            raise ValueError("Evidence input too large")
        features = json.loads(source)
        if not isinstance(features, dict):
            raise ValueError("Expected an object")
        result = decide(Evidence(**features))
    except (TypeError, ValueError):
        print("Invalid evidence input", file=sys.stderr)
        return 2
    print(json.dumps(result))
    return 0


if __name__ == "__main__":
    sys.exit(main())
