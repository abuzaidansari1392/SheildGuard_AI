import os
import joblib

from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split

from preprocess import clean_text
from features import create_vectorizer
from dataset import load_dataset


def train_model():

    BASE_DIR = os.path.dirname(os.path.dirname(__file__))
    dataset_path = os.path.join(BASE_DIR, "Data", "bank_dataset.csv")

    texts, labels = load_dataset(dataset_path)

    texts = [clean_text(t) for t in texts]

    vectorizer = create_vectorizer()
    X = vectorizer.fit_transform(texts)

    X_train, X_test, y_train, y_test = train_test_split(
        X, labels, test_size=0.2, random_state=42
    )

    model = LogisticRegression(max_iter=1000)
    model.fit(X_train, y_train)

    accuracy = model.score(X_test, y_test)
    print("Accuracy:", accuracy)

    save_dir = os.path.join(BASE_DIR, "ml", "saved_model")
    os.makedirs(save_dir, exist_ok=True)

    joblib.dump(model, os.path.join(save_dir, "model.pkl"))
    joblib.dump(vectorizer, os.path.join(save_dir, "vectorizer.pkl"))


if __name__ == "__main__":
    train_model()