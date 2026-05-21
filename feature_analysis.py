import pandas as pd
import numpy as np
from sklearn.preprocessing import LabelEncoder
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import cross_val_score

df = pd.read_csv("cleaned_mental_health_dataset.csv")

# Process it all to numbers
def preprocess(df):
    df_new = df.copy()
    for col in df_new.columns:
        if df_new[col].dtype == 'object':
            df_new[col] = LabelEncoder().fit_transform(df_new[col].astype(str))
    df_new = df_new.fillna(0)
    return df_new

df_num = preprocess(df)

# Target
df_num["Mental_Health_Score"] = (df_num["Stress_Level"] + df_num["Depression_Score"] + df_num["Anxiety_Score"]) / 3
y = pd.cut(df_num["Mental_Health_Score"], bins=[-1, 3, 6, 9, 100], labels=[0, 1, 2, 3])

# Features - Drop EVERYTHING related to the score components
X = df_num.drop(["Stress_Level", "Depression_Score", "Anxiety_Score", "Mental_Health_Score"], axis=1)

# Check feature importance
rf = RandomForestClassifier(n_estimators=100, random_state=42)
scores = cross_val_score(rf, X, y, cv=5)
print(f"Cross-val Accuracy: {scores.mean():.4f} (+/- {scores.std():.4f})")

rf.fit(X, y)
importances = pd.Series(rf.feature_importances_, index=X.columns).sort_values(ascending=False)
print("\nFeature Importances:")
print(importances)
