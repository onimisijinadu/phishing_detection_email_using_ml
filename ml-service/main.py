
import joblib

from fastapi import FastAPI
from pydantic import BaseModel

import re

def preprocess_email(text):

    text = text.lower()

    text = re.sub(r"<[^>]+>", " ", text)

    text = re.sub(
        r"https?://\S+|www\.\S+",
        " URLTOKEN ",
        text
    )

    text = re.sub(
        r"\b[\w.+-]+@[\w.-]+\.[a-zA-Z]{2,}\b",
        " EMAILTOKEN ",
        text
    )

    text = re.sub(r"\s+", " ", text)

    return text.strip()

# Initialize FastAPI
app = FastAPI(title="Phishing Email Detection API")

# Load trained model
model = joblib.load("models/random_forest.pkl")


# Define request data
class EmailRequest(BaseModel):
    email: str


# Home endpoint
@app.get("/")
def home():
    return {
        "message": "Phishing Email Detection API is running"
    }


# Prediction endpoint
@app.post("/predict")
def predict_email(request: EmailRequest):

    email = request.email.strip()

    if not email:
        return {"error": "Email text cannot be empty"}
    cleaned_email = preprocess_email(email)
    # Get prediction
    prediction = model.predict([cleaned_email])[0]

    # Get probabilities for each class
    probabilities = model.predict_proba([cleaned_email])[0]

    # Find the probability corresponding to the predicted class
    predicted_class_index = list(model.classes_).index(prediction)

    confidence = probabilities[predicted_class_index] * 100

    # Determine result
    if prediction == 1:
        result = "Phishing / Suspicious Email"
    else:
        result = "Legitimate Email"

    return {
        "prediction": int(prediction),
        "result": result,
        "confidence": round(float(confidence), 2)
    }
