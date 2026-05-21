import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { FaUser, FaArrowRight, FaArrowLeft, FaCheck } from "react-icons/fa";

const Predict = () => {

  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);

  const [formData, setFormData] = useState({
    age: "", cgpa: "", financial: "", credits: "",
    q1: null, q2: null, q3: null, q4: null, q5: null, q6: null, q7: null, q8: null, q9: null
  });

  const [result, setResult] = useState(null);

  const questions = [
    { id: 1, text: "How often do you feel overwhelmed by academic work?", category: "Stress" },
    { id: 2, text: "How often do you feel immense pressure to perform academically?", category: "Stress" },
    { id: 3, text: "How often do you struggle to relax after studying?", category: "Stress" },
    { id: 4, text: "How often do you feel nervous, anxious, or on edge?", category: "Anxiety" },
    { id: 5, text: "How often do you hopelessly overthink future outcomes?", category: "Anxiety" },
    { id: 6, text: "How often do you feel restless or unable to sit still?", category: "Anxiety" },
    { id: 7, text: "How often do you feel little interest or pleasure in activities?", category: "Depression" },
    { id: 8, text: "How often do you feel tired, sluggish, or have low energy?", category: "Depression" },
    { id: 9, text: "How often do you feel sad, hopeless, or emotionally empty?", category: "Depression" }
  ];

  const scaleOptions = [
    { value: 0, label: "Never", color: "bg-green-100 hover:bg-green-200 border-green-300 text-green-800" },
    { value: 1, label: "Rarely", color: "bg-emerald-100 hover:bg-emerald-200 border-emerald-300 text-emerald-800" },
    { value: 2, label: "Sometimes", color: "bg-yellow-100 hover:bg-yellow-200 border-yellow-300 text-yellow-800" },
    { value: 3, label: "Frequently", color: "bg-orange-100 hover:bg-orange-200 border-orange-300 text-orange-800" },
    { value: 4, label: "Usually", color: "bg-rose-100 hover:bg-rose-200 border-rose-300 text-rose-800" },
    { value: 5, label: "Always", color: "bg-red-100 hover:bg-red-200 border-red-300 text-red-800" }
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const setAnswer = (qId, val) => {
    setFormData({ ...formData, [`q${qId}`]: val });
  };

  const canProceedStep1 = formData.age && formData.financial;
  const canProceedStep2 = formData.cgpa && formData.credits;
  const answeredQ = Object.keys(formData).filter(k => k.startsWith('q') && formData[k] !== null).length;
  const canSubmit = answeredQ === 9;

  const predict = async () => {
    setIsProcessing(true);

    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      alert("Please login first.");
      setIsProcessing(false);
      return;
    }

    const storedId = localStorage.getItem("userId") || user?._id || user?.id || "000000";
    const userId = parseInt(String(storedId).slice(-6), 16) || 0;

    const stress = Math.round(((Number(formData.q1) || 0) + (Number(formData.q2) || 0) + (Number(formData.q3) || 0)) / 3);
    const anxiety = Math.round(((Number(formData.q4) || 0) + (Number(formData.q5) || 0) + (Number(formData.q6) || 0)) / 3);
    const depression = Math.round(((Number(formData.q7) || 0) + (Number(formData.q8) || 0) + (Number(formData.q9) || 0)) / 3);

    try {
      const response = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: userId,
          Age: Number(formData.age),
          CGPA: Number(formData.cgpa),
          Stress_Level: stress,
          Depression_Score: depression,
          Anxiety_Score: anxiety,
          Financial_Stress: Number(formData.financial),
          Semester_Credit_Load: Number(formData.credits)
        })
      });

      const data = await response.json();

      const score = Math.round(((stress + anxiety + depression) / 15) * 100);

      setResult({
        risk: data["Predicted Mental Risk"] || "Low",
        recommendation: data["Recommendation"] || "Maintain healthy habits.",
        score: score
      });

      setStep(4);
    } catch {
      alert("Server connection failed. Is the prediction API running?");
    }
    
    setIsProcessing(false);
  };

  const getResultStyle = () => {
    if (!result || !result.risk) return "bg-slate-50 border-slate-200 text-slate-900";
    const risk = result.risk.toLowerCase();
    if (risk.includes("low")) return "bg-green-50 border-green-500 text-green-900";
    if (risk.includes("moderate")) return "bg-yellow-50 border-yellow-500 text-yellow-900";
    return "bg-red-50 border-red-500 text-red-900";
  };

  const getEmoji = () => {
    if (!result || !result.risk) ;
    const risk = result.risk.toLowerCase();
    if (risk.includes("low")) ;
    if (risk.includes("moderate")) ;
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen py-24 flex items-center justify-center bg-slate-50 px-6">
        <div className="text-center py-10 bg-white border border-slate-200 rounded-3xl shadow-xl max-w-md w-full animate-in fade-in zoom-in duration-500">
          <FaUser className="mx-auto text-5xl text-indigo-200 mb-4" />
          <h3 className="text-2xl font-bold text-slate-800 mb-2">Login Required</h3>
          <p className="text-slate-500 mb-8 px-8">To safely analyze and store your wellness predictions, please log in.</p>
          <button
            onClick={() => navigate("/login")}
            className="bg-indigo-600 hover:bg-indigo-700 transition text-white px-8 py-3 rounded-full font-bold shadow-md"
          >
            Sign In to Proceed
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 bg-slate-50">
      
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-5xl font-extrabold text-center text-slate-900 mb-8 tracking-tight">
          Mental Wellness <span className="text-emerald-600">Predictor</span>
        </h1>

        {/* PROGRESS INDICATOR */}
        <div className="mb-10 px-4 md:px-0">
          <div className="flex justify-between text-xs font-semibold text-slate-400 mb-2">
            <span className={step >= 1 ? "text-green-600" : ""}>Basics</span>
            <span className={step >= 2 ? "text-green-600" : ""}>Academics</span>
            <span className={step >= 3 ? "text-green-600" : ""}>Assessment</span>
            <span className={step >= 4 ? "text-green-600" : ""}>Report</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2">
            <div
              className="bg-indigo-600 h-2 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${((step - 1) / 3) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-white shadow-xl rounded-3xl p-6 md:p-10 border border-slate-100 overflow-hidden relative min-h-[400px]">

          {/* STEP 1: DEMOGRAPHICS */}
          {step === 1 && (
            <div className="animate-in slide-in-from-right-8 fade-in duration-500">
              <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                1. Demographic Information
              </h2>
              <div className="space-y-6">
                <div>
                  <label className="block font-semibold mb-2 text-slate-700">What is your Age?</label>
                  <input
                    type="number" name="age"
                    value={formData.age} onChange={handleChange}
                    className="w-full border-2 border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 rounded-xl p-4 transition-all text-lg"
                    placeholder="e.g. 21"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-2 text-slate-700">Self-report Financial Stress (0-5 scale)</label>
                  <p className="text-sm text-slate-500 mb-3">0 = Not stressed, 5 = Overwhelmingly stressed</p>
                  <input
                    type="number" name="financial" min="0" max="5"
                    value={formData.financial} onChange={handleChange}
                    className="w-full border-2 border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 rounded-xl p-4 transition-all text-lg"
                    placeholder="Rate 0 to 5"
                  />
                </div>
              </div>
              <div className="mt-10 flex justify-end">
                <button
                  disabled={!canProceedStep1}
                  onClick={() => setStep(2)}
                  className={`flex items-center gap-2 px-8 py-3 rounded-full font-bold transition-all ${canProceedStep1 ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}
                >
                  Next Step <FaArrowRight />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: ACADEMICS */}
          {step === 2 && (
            <div className="animate-in slide-in-from-right-8 fade-in duration-500">
              <h2 className="text-2xl font-bold text-slate-800 mb-6">
                2. Academic Caseload
              </h2>
              <div className="space-y-6">
                <div>
                  <label className="block font-semibold mb-2 text-slate-700">Current CGPA (Out of 10.0)</label>
                  <input
                    type="number" step="0.1" name="cgpa"
                    value={formData.cgpa} onChange={handleChange}
                    className="w-full border-2 border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 rounded-xl p-4 transition-all text-lg"
                    placeholder="e.g. 8.5"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-2 text-slate-700">Total Semester Credits Enrolled</label>
                  <input
                    type="number" name="credits"
                    value={formData.credits} onChange={handleChange}
                    className="w-full border-2 border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 rounded-xl p-4 transition-all text-lg"
                    placeholder="e.g. 18"
                  />
                </div>
              </div>
              <div className="mt-10 flex justify-between">
                <button onClick={() => setStep(1)} className="flex items-center gap-2 px-6 py-3 rounded-full font-bold text-slate-600 hover:bg-slate-100 transition-all">
                  <FaArrowLeft /> Back
                </button>
                <button
                  disabled={!canProceedStep2}
                  onClick={() => setStep(3)}
                  className={`flex items-center gap-2 px-8 py-3 rounded-full font-bold transition-all ${canProceedStep2 ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}
                >
                  Next Step <FaArrowRight />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: EMOTIONAL ASSESSMENT */}
          {step === 3 && (
            <div className="animate-in slide-in-from-right-8 fade-in duration-500">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-800">
                  3. Emotional Questionnaire
                </h2>
                <div className="px-4 py-1.5 bg-indigo-50 text-indigo-700 font-bold rounded-full text-sm">
                  {answeredQ} / 9 Answered
                </div>
              </div>

              <div className="space-y-12 mb-10 max-h-[60vh] overflow-y-auto pr-2 pb-4 scrollbar-thin scrollbar-thumb-slate-300">
                {questions.map((q) => {
                  const val = formData[`q${q.id}`];
                  return (
                    <div key={q.id} className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                      <p className="mb-5 text-lg font-medium text-slate-800">
                        {q.id}. {q.text}
                      </p>
                      <div className="flex flex-wrap gap-2 md:gap-3">
                        {scaleOptions.map((opt) => {
                          const isSelected = val === opt.value;
                          return (
                            <button
                              key={opt.value}
                              onClick={() => setAnswer(q.id, opt.value)}
                              className={`flex-1 min-w-[100px] border py-2 px-2 rounded-xl text-sm font-semibold transition-all ${
                                isSelected 
                                ? `${opt.color} shadow-sm ring-2 ring-offset-1 ring-slate-400` 
                                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100'
                              }`}
                            >
                              <div className="text-xs mb-1 opacity-70">Scale: {opt.value}</div>
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 pt-6 border-t border-slate-100 flex justify-between bg-white z-10 relative">
                <button onClick={() => setStep(2)} className="flex items-center gap-2 px-6 py-3 rounded-full font-bold text-slate-600 hover:bg-slate-100 transition-all">
                  <FaArrowLeft /> Back
                </button>
                <button
                  disabled={!canSubmit || isProcessing}
                  onClick={predict}
                  className={`flex items-center gap-2 px-10 py-4 rounded-full font-bold transition-all shadow-xl ${
                    !canSubmit ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none' :
                    isProcessing ? 'bg-indigo-400 text-white cursor-wait' :
                    'bg-indigo-600 hover:bg-indigo-700 hover:-translate-y-1 text-white ring-4 ring-indigo-100'
                  }`}
                >
                  {isProcessing ? 'Analyzing Data...' : (
                    <>Analyze Wellness <FaCheck /></>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: RESULT */}
          {step === 4 && result && (
            <div className={`animate-in zoom-in fade-in duration-700 text-center py-10 ${getResultStyle()} rounded-3xl border-4 p-8`}>
              <div className="text-6xl mb-6">{getEmoji()}</div>
              <h3 className="text-3xl font-extrabold mb-8">Assessment Complete</h3>
              
              <div className="bg-white/60 p-6 rounded-2xl mb-8 border border-white/40 shadow-sm max-w-sm mx-auto">
                <p className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Calculated Risk Level</p>
                <p className="text-3xl font-black capitalize">{result.risk}</p>
                
                <div className="mt-8">
                   <div className="flex justify-between text-xs font-bold uppercase mb-2">
                     <span>Wellness Burden Index</span>
                     <span>{result.score}%</span>
                   </div>
                   <div className="w-full bg-slate-200/50 rounded-full h-3">
                     <div 
                       className="bg-current h-3 rounded-full transition-all duration-1000 ease-out" 
                       style={{width: `${result.score}%`}}
                     ></div>
                   </div>
                </div>
              </div>

              <div className="bg-white/80 p-6 rounded-2xl text-left max-w-xl mx-auto shadow-sm">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Clinical Recommendation</p>
                <p className="text-lg font-semibold text-slate-800">{result.recommendation}</p>
              </div>

              <div className="mt-12 flex flex-col md:flex-row justify-center gap-4">
                <button 
                  onClick={() => navigate("/history")}
                  className="px-8 py-3 bg-white hover:bg-slate-50 shadow text-slate-800 font-bold rounded-full transition-all"
                >
                  View My History
                </button>
                <button 
                  onClick={() => navigate("/menu")}
                  className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 shadow border-none text-white font-bold rounded-full transition-all"
                >
                  Connect with an Expert
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Predict;