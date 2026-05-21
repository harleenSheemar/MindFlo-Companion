from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pandas as pd
import pickle
import sqlite3
from datetime import datetime

app = FastAPI(title="Mental Health Risk Prediction API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

try:
    model = pickle.load(open("mental_health_risk_model.pkl", "rb"))
    encoder = pickle.load(open("risk_label_encoder.pkl", "rb"))
    columns = pickle.load(open("model_columns.pkl", "rb"))
    print("Model loaded successfully")
except Exception as e:
    print("Error loading model:", e)

conn = sqlite3.connect("mental_health.db", check_same_thread=False)
cursor = conn.cursor()

cursor.execute("""
CREATE TABLE IF NOT EXISTS predictions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    age INTEGER,
    cgpa REAL,
    stress_level INTEGER,
    depression_score INTEGER,
    anxiety_score INTEGER,
    financial_stress INTEGER,
    semester_credit_load INTEGER,
    predicted_risk TEXT,
    created_at TEXT
)
""")

conn.commit()

class StudentData(BaseModel):
    user_id: int
    Age: int
    CGPA: float
    Stress_Level: int
    Depression_Score: int
    Anxiety_Score: int
    Financial_Stress: int
    Semester_Credit_Load: int


def save_prediction(data: StudentData, risk: str):

    cursor.execute("""
    INSERT INTO predictions
    (user_id, age, cgpa, stress_level, depression_score, anxiety_score,
    financial_stress, semester_credit_load, predicted_risk, created_at)
    VALUES (?,?,?,?,?,?,?,?,?,?)
    """, (
        data.user_id,
        data.Age,
        data.CGPA,
        data.Stress_Level,
        data.Depression_Score,
        data.Anxiety_Score,
        data.Financial_Stress,
        data.Semester_Credit_Load,
        risk,
        datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    ))

    conn.commit()


@app.get("/")
def home():
    return {"message": "Mental Health Prediction API Running"}


@app.post("/predict")
def predict(data: StudentData):

    try:

        input_data = data.dict()
        print("INPUT DATA:", input_data)

        user_id = input_data.pop("user_id")

        df = pd.DataFrame([input_data])

        df = df.reindex(columns=columns, fill_value=0)

        prediction = model.predict(df)

        risk = encoder.inverse_transform(prediction)[0]

        if risk.lower() == "severe":
            risk = "High"

        save_prediction(data, risk)

        avg_score = (data.Stress_Level + data.Depression_Score + data.Anxiety_Score) / 3

        if avg_score >= 4.5:
            recommendation = "CRITICAL: Please contact a mental health professional or emergency services immediately."
        elif risk.lower() == "high":
            recommendation = "HIGH RISK: We strongly recommend booking a session with one of our clinical experts."
        elif risk.lower() == "moderate":
            recommendation = "MODERATE RISK: Consider stress management workshops and talking to a counselor."
        else:
            recommendation = "LOW RISK: Maintain your healthy routine and continue practicing mindfulness."

        return {
            "Predicted Mental Risk": risk,
            "Recommendation": recommendation
        }

    except Exception as e:
        return {"error": str(e)}

@app.get("/predictions/{user_id}")
def get_predictions(user_id: int):

    cursor.execute(
        "SELECT * FROM predictions WHERE user_id=? ORDER BY id DESC",
        (user_id,)
    )

    rows = cursor.fetchall()

    results = []

    for row in rows:
        results.append({
            "id": row[0],
            "user_id": row[1],
            "age": row[2],
            "cgpa": row[3],
            "stress_level": row[4],
            "depression_score": row[5],
            "anxiety_score": row[6],
            "financial_stress": row[7],
            "semester_credit_load": row[8],
            "risk": row[9],
            "created_at": row[10]
        })

    return results