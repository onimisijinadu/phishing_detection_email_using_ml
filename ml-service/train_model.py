import pandas as pd
import joblib
import os

from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.pipeline import Pipeline

from sklearn.linear_model import LogisticRegression
from sklearn.naive_bayes import MultinomialNB
from sklearn.ensemble import RandomForestClassifier

from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix
)

# Load dataset
df = pd.read_csv("dataset/cleaned_emails_v2.csv")

# Clean missing and empty values
df = df.dropna(subset=["cleaned_text", "label"]).copy()
df["cleaned_text"] = df["cleaned_text"].astype(str).str.strip()
df = df[df["cleaned_text"] != ""].copy()

X = df["cleaned_text"]
y = df["label"]

# Split dataset
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y
)

# Define models
models = {
    "logistic_regression": LogisticRegression(
        max_iter=1000,
        class_weight="balanced"
    ),

    "naive_bayes": MultinomialNB(
        fit_prior=False
    ),

    "random_forest": RandomForestClassifier(
        n_estimators=100,
        class_weight="balanced",
        random_state=42,
        n_jobs=-1
    )
}

# Create models directory
os.makedirs("models", exist_ok=True)

# Train, evaluate and save each pipeline
for name, classifier in models.items():

    pipeline = Pipeline([
        ("tfidf", TfidfVectorizer(max_features=5000)),
        ("classifier", classifier)
    ])

    print(f"\nTRAINING: {name}")

    pipeline.fit(X_train, y_train)

    y_pred = pipeline.predict(X_test)

    print("Accuracy:", accuracy_score(y_test, y_pred))
    print("\nClassification Report:")
    print(classification_report(y_test, y_pred))
    print("\nConfusion Matrix:")
    print(confusion_matrix(y_test, y_pred))

    # Save complete pipeline
    joblib.dump(pipeline, f"models/{name}.pkl")

    print(f"Saved: models/{name}.pkl")

print("\nALL MODELS TRAINED AND SAVED SUCCESSFULLY!")

# import pandas as pd

# from sklearn.model_selection import train_test_split
# from sklearn.feature_extraction.text import TfidfVectorizer

# from sklearn.linear_model import LogisticRegression
# from sklearn.metrics import accuracy_score, classification_report
# from sklearn.metrics import confusion_matrix, ConfusionMatrixDisplay
# import matplotlib.pyplot as plt

# from sklearn.naive_bayes import MultinomialNB
# from sklearn.ensemble import RandomForestClassifier
# from sklearn.metrics import precision_score, recall_score, f1_score




# # Load cleaned dataset
# df = pd.read_csv("dataset/cleaned_emails_v2.csv")


# df = pd.read_csv("dataset/cleaned_emails_v2.csv")

# print("MISSING VALUES:")
# print(df["cleaned_text"].isna().sum())

# print("EMPTY EMAILS:")
# print((df["cleaned_text"].str.strip() == "").sum())


# df = df.dropna(subset=["cleaned_text", "label"]).copy()

# df["cleaned_text"] = df["cleaned_text"].astype(str).str.strip()

# df = df[df["cleaned_text"] != ""].copy()

# X = df["cleaned_text"]
# y = df["label"]


# # Separate input (email text) and output (labels)
# X = df["cleaned_text"]
# y = df["label"]

# # Split dataset: 80% training, 20% testing
# X_train, X_test, y_train, y_test = train_test_split(
#     X,
#     y,
#     test_size=0.2,
#     random_state=42,
#     stratify=y
# )

# # Initialize TF-IDF
# tfidf = TfidfVectorizer(max_features=5000)

# # Learn vocabulary from training data and transform it
# X_train_tfidf = tfidf.fit_transform(X_train)

# # Transform test data using the same vocabulary
# X_test_tfidf = tfidf.transform(X_test)

# # Display results
# print("TRAINING DATA SHAPE:", X_train_tfidf.shape)
# print("TESTING DATA SHAPE:", X_test_tfidf.shape)

# print("\nTRAINING LABEL DISTRIBUTION:")
# print(y_train.value_counts())

# print("\nTESTING LABEL DISTRIBUTION:")
# print(y_test.value_counts())





# # Initialize Logistic Regression
# model = LogisticRegression(
#     max_iter=1000,
#     class_weight="balanced"
# )

# # Train the model
# model.fit(X_train_tfidf, y_train)

# # Make predictions
# y_pred = model.predict(X_test_tfidf)

# # Evaluate model
# print("\nLOGISTIC REGRESSION RESULTS")

# print("Accuracy:", accuracy_score(y_test, y_pred))

# print("\nClassification Report:")
# print(classification_report(y_test, y_pred))


# # Generate confusion matrix
# cm = confusion_matrix(y_test, y_pred)

# print("\nCONFUSION MATRIX:")
# print(cm)

# # Display confusion matrix
# display = ConfusionMatrixDisplay(
#     confusion_matrix=cm,
#     display_labels=["Legitimate", "Phishing"]
# )

# display.plot(cmap="Blues")
# plt.title("Logistic Regression Confusion Matrix")
# plt.show()



# # Initialize Multinomial Naive Bayes
# nb_model = MultinomialNB(fit_prior=False)

# # Train the model
# nb_model.fit(X_train_tfidf, y_train)

# # Make predictions
# nb_pred = nb_model.predict(X_test_tfidf)

# # Evaluate model
# print("\nMULTINOMIAL NAIVE BAYES RESULTS")

# print("Accuracy:", accuracy_score(y_test, nb_pred))

# print("\nClassification Report:")
# print(classification_report(y_test, nb_pred))

# # Confusion Matrix
# nb_cm = confusion_matrix(y_test, nb_pred)

# print("\nCONFUSION MATRIX:")
# print(nb_cm)



# # Initialize Random Forest
# rf_model = RandomForestClassifier(
#     n_estimators=100,
#     class_weight="balanced",
#     random_state=42,
#     n_jobs=-1
# )

# # Train the model
# rf_model.fit(X_train_tfidf, y_train)

# # Make predictions
# rf_pred = rf_model.predict(X_test_tfidf)

# # Evaluate model
# print("\nRANDOM FOREST RESULTS")

# print("Accuracy:", accuracy_score(y_test, rf_pred))

# print("\nClassification Report:")
# print(classification_report(y_test, rf_pred))

# # Confusion Matrix
# rf_cm = confusion_matrix(y_test, rf_pred)

# print("\nCONFUSION MATRIX:")
# print(rf_cm)



# from sklearn.metrics import precision_score, recall_score, f1_score

# # Collect model predictions
# predictions = {
#     "Logistic Regression": y_pred,
#     "Multinomial Naive Bayes": nb_pred,
#     "Random Forest": rf_pred
# }

# # Compare model performance
# results = []

# for name, predictions_for_model in predictions.items():
#     results.append({
#         "Model": name,
#         "Accuracy": accuracy_score(y_test, predictions_for_model),
#         "Precision": precision_score(y_test, predictions_for_model),
#         "Recall": recall_score(y_test, predictions_for_model),
#         "F1-Score": f1_score(y_test, predictions_for_model)
#     })

# comparison = pd.DataFrame(results)

# print("\nFINAL MODEL COMPARISON")
# print(comparison.to_string(index=False))

# # Plot comparison chart
# comparison.set_index("Model")[
#     ["Accuracy", "Precision", "Recall", "F1-Score"]
# ].plot(kind="bar", figsize=(10, 6))

# plt.title("Machine Learning Model Performance Comparison")
# plt.ylabel("Score")
# plt.ylim(0, 1.05)
# plt.xticks(rotation=15)
# plt.legend(loc="lower right")
# plt.tight_layout()
# plt.show()
