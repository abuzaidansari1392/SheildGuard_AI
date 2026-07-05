def calculate_confidence(rule_score, ml_score, behavior_score):

    agreement = 0

    if rule_score > 0.5:
        agreement += 1
    if ml_score > 0.5:
        agreement += 1
    if behavior_score > 0.5:
        agreement += 1

    confidence = agreement / 3

    return confidence