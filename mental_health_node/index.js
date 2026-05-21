const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

const db = new sqlite3.Database("mental_health.db");

db.run(`
CREATE TABLE IF NOT EXISTS predictions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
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
`);

app.get("/", (req,res)=>{
    res.sendFile(__dirname + "/index.html");
});

app.post("/save_prediction", (req, res) => {

    const data = req.body;

    const query = `
    INSERT INTO predictions
    (age,cgpa,stress_level,depression_score,anxiety_score,financial_stress,semester_credit_load,predicted_risk,created_at)
    VALUES (?,?,?,?,?,?,?,?,?)
    `;

    db.run(query, [
        data.Age,
        data.CGPA,
        data.Stress_Level,
        data.Depression_Score,
        data.Anxiety_Score,
        data.Financial_Stress,
        data.Semester_Credit_Load,
        data.Predicted_Risk,
        new Date().toISOString()
    ], function(err){

        if(err){
            console.log(err);
            return res.status(500).json({error:"Database error"});
        }

        res.json({
            message:"Prediction saved",
            id:this.lastID
        });

    });

});

app.get("/predictions", (req,res)=>{

    db.all("SELECT * FROM predictions", [], (err,rows)=>{

        if(err){
            return res.status(500).json({error:err.message});
        }

        res.json(rows);

    });

});

app.listen(PORT, ()=>{
    console.log(`Server running on http://localhost:${PORT}`);
});