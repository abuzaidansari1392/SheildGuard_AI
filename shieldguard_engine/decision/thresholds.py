class DecisionThresholds:

    def __init__(self):

        self.thresholds = {
            "allow": 0.2,
            "monitor": 0.4,
            "sanitize": 0.6,
            "block": 0.8
        }

    def get(self):
        return self.thresholds