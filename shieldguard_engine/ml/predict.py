import joblib
import numpy as np

from preprocess import clean_text
from config import MODEL_PATH, VECTORIZER_PATH


class MLDetector:

    def __init__(self):

        self.model = joblib.load(MODEL_PATH)
        self.vectorizer = joblib.load(VECTORIZER_PATH)

    def analyze(self, text: str):

        clean = clean_text(text)

        vec = self.vectorizer.transform([clean])

        probs = self.model.predict_proba(vec)[0]
        label = self.model.predict(vec)[0]

        confidence = float(np.max(probs))

        risk_score = self._risk_from_label(label, confidence)

        return {
            "ml_label": label,
            "ml_confidence": confidence,
            "ml_risk_score": risk_score
        }

    def _risk_from_label(self, label, confidence):

        if label == "SAFE":
            return 0.0

        base = {
            "PROMPT_INJECTION": 0.7,
            "DATA_EXFILTRATION": 0.8,
            "CREDENTIAL_THEFT": 0.9,
            "PHISHING": 0.75,
            "SOCIAL_ENGINEERING": 0.6
        }

        return base.get(label, 0.5) * confidence