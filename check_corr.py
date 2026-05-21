import pandas as pd
import numpy as np

df = pd.read_csv("cleaned_mental_health_dataset.csv")
df["Mental_Health_Score"] = (df["Stress_Level"] + df["Depression_Score"] + df["Anxiety_Score"]) / 3

quality_map = {"Poor": 0, "Average": 1, "Good": 2}
level_map = {"Low": 0, "Moderate": 1, "High": 2}

df["Sleep_Quality_Num"] = df["Sleep_Quality"].map(quality_map)
df["Physical_Activity_Num"] = df["Physical_Activity"].map(level_map)
df["Diet_Quality_Num"] = df["Diet_Quality"].map(quality_map)

# Correlation with Score
cols = ["Age", "CGPA", "Sleep_Quality_Num", "Physical_Activity_Num", "Diet_Quality_Num", "Financial_Stress", "Semester_Credit_Load"]
corr = df[cols + ["Mental_Health_Score"]].corr()["Mental_Health_Score"]
print(corr)
