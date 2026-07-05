# File: shieldguard_engine/behavior/trust_model.py


def update_trust(trust_score, behavior_score):

    if behavior_score > 0.7:
        trust_score -= 0.2
    elif behavior_score > 0.4:
        trust_score -= 0.1
    else:
        trust_score += 0.05

    trust_score = max(0, min(1, trust_score))

    return trust_score