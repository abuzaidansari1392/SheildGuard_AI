# File: shieldguard_engine/behavior/features.py

import time


def frequency_score(timestamps):

    if len(timestamps) < 2:
        return 0

    time_diff = timestamps[-1] - timestamps[-2]

    if time_diff < 1:
        return 0.4
    elif time_diff < 3:
        return 0.3
    elif time_diff < 6:
        return 0.2
    return 0


def repetition_score(messages):

    if len(messages) < 2:
        return 0

    last_msg = messages[-1]
    repeat_count = messages.count(last_msg)

    if repeat_count > 3:
        return 0.4
    elif repeat_count > 2:
        return 0.3
    elif repeat_count > 1:
        return 0.2
    return 0


def escalation_score(intent_flags):

    if len(intent_flags) < 2:
        return 0

    if intent_flags[-1] and not intent_flags[-2]:
        return 0.35

    return 0


def anomaly_score(rule_scores, ml_scores):

    if not rule_scores:
        return 0

    last_rule = rule_scores[-1]
    last_ml = ml_scores[-1]

    if last_rule > 0.6 or last_ml > 0.7:
        return 0.4

    if last_rule > 0.4 or last_ml > 0.5:
        return 0.25

    return 0