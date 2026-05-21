import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier, AdaBoostClassifier
from sklearn.svm import SVC
from sklearn.metrics import accuracy_score
import pickle

# 1. Load data
df = pd.read_csv("cleaned_mental_health_dataset.csv")

# 2. Target Engineering
df["Mental_Health_Score"] = (df["Stress_Level"] + df["Depression_Score"] + df["Anxiety_Score"]) / 3
df["Mental_Risk"] = pd.cut(
    df["Mental_Health_Score"],
    bins=[-1, 2.0, 3.5, 5.1],
    labels=["Low", "Moderate", "High"]
)

# 3. Features for the Prediction Page (Matching Predict.jsx form)
# We include age, cgpa, scores, financial stress and credit load
features = ["Age", "CGPA", "Stress_Level", "Depression_Score", "Anxiety_Score", "Financial_Stress", "Semester_Credit_Load"]
X = df[features]
y = df["Mental_Risk"]

# 4. Feature Encoding
# 4. Target Encode
le = LabelEncoder()
y_encoded = le.fit_transform(y)

# 5. Split
X_train, X_test, y_train, y_test = train_test_split(X, y_encoded, test_size=0.2, random_state=42, stratify=y_encoded)

# 7. Define Models (Removed Logistic Regression as requested)
models = {
    "Decision Tree": DecisionTreeClassifier(class_weight='balanced'),
    "Random Forest": RandomForestClassifier(n_estimators=100, class_weight='balanced', random_state=42),
    "Gradient Boosting": GradientBoostingClassifier(n_estimators=100, random_state=42),
    "AdaBoost": AdaBoostClassifier(n_estimators=100, random_state=42),
    "SVM": SVC(kernel='rbf', class_weight='balanced', probability=True)
}

# 8. Compare Models
results = {}
for name, model in models.items():
    model.fit(X_train, y_train)
    acc = accuracy_score(y_test, model.predict(X_test))
    results[name] = acc
    print(f"{name} Accuracy: {acc:.4f}")

# 9. Choose the Best Model
best_model_name = max(results, key=results.get)
best_model = models[best_model_name]
print(f"\nBest Model: {best_model_name} with Accuracy: {results[best_model_name]:.4f}")

# 10. Save Artifacts
with open("mental_health_risk_model.pkl", "wb") as f: pickle.dump(best_model, f)
with open("risk_label_encoder.pkl", "wb") as f: pickle.dump(le, f)
with open("model_columns.pkl", "wb") as f: pickle.dump(X.columns.tolist(), f)

print(f"\nSaved the {best_model_name} as the production model.")
