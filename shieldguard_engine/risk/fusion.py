def fuse_attacks(rule_attacks, ml_flag):

    attacks = set(rule_attacks)

    if ml_flag:
        attacks.add("ML Detected Threat")

    return list(attacks)