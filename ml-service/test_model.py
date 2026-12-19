
import joblib

# Load the saved Random Forest pipeline
model = joblib.load("models/random_forest.pkl")

# Sample emails
emails = [
    """
    Dear Customer,

    Your account has been suspended.
    Click here to verify your password immediately.
    """,

    """
    Hello John,

    The meeting has been scheduled for tomorrow at 10am.
    Please find the attached agenda.
    """
]

# Make predictions
predictions = model.predict(emails)

# Display results
for email, prediction in zip(emails, predictions):

    print("\nEMAIL:")
    print(email)

    print("\nPREDICTION:")

    if prediction == 1:
        print("Phishing / Suspicious Email")
    else:
        print("Legitimate Email")

    print("-" * 50)
