# File: shieldguard_api/services/guard_service.py

from shieldguard_engine.analyzer.orchestrator import ShieldGuard
from shieldguard_engine.analyzer.modes import AnalyzerMode


guard = ShieldGuard(mode=AnalyzerMode.STATEFUL)


def analyze_message(message: str, user_id: str | None):

    result = guard.analyze(
        message,
        user_id=user_id
    )

    return result