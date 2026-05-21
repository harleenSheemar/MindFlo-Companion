import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  FaShieldAlt, FaExclamationTriangle, FaCalendarDay,
  FaChartBar, FaSmileBeam, FaArrowRight, FaArrowLeft,
  FaSignInAlt, FaBrain, FaUserMd, FaLightbulb, FaLeaf
} from "react-icons/fa";

const getRisk = (risk) => {
  if (!risk) return null;
  const r = risk.toLowerCase();
  if (r.includes("low"))      return { cls: "badge-green",  icon: <FaShieldAlt />,          label: risk, row: "border-l-2 border-emerald-400" };
  if (r.includes("moderate")) return { cls: "badge-amber",  icon: <FaExclamationTriangle />, label: risk, row: "border-l-2 border-amber-400" };
  return                             { cls: "badge-red",    icon: <FaExclamationTriangle />, label: risk, row: "border-l-2 border-red-400" };
};

const SLIDES = [
  {
    icon:    <FaLeaf className="text-2xl text-emerald-500" />,
    tag:     "Wellness Tip",
    title:   "Breathe & Reset",
    body:    "Try the 4-7-8 breathing technique: inhale for 4 counts, hold for 7, exhale for 8. Repeat 3 times to activate your parasympathetic nervous system.",
    color:   "from-emerald-50 to-teal-50",
    border:  "border-emerald-100",
  },
  {
    icon:    <FaBrain className="text-2xl text-blue-500" />,
    tag:     "Did You Know?",
    title:   "Sleep & Mental Health",
    body:    "Adults who sleep fewer than 7 hours per night are 3x more likely to report symptoms of anxiety. Consistent sleep schedules dramatically improve emotional resilience.",
    color:   "from-blue-50 to-cyan-50",
    border:  "border-blue-100",
  },
  {
    icon:    <FaUserMd className="text-2xl text-violet-500" />,
    tag:     "Expert Insight",
    title:   "Regular Check-ins Matter",
    body:    "Monthly mental health assessments help you detect early warning signs before they escalate. Small proactive steps today prevent major interventions tomorrow.",
    color:   "from-violet-50 to-purple-50",
    border:  "border-violet-100",
  },
  {
    icon:    <FaLightbulb className="text-2xl text-amber-500" />,
    tag:     "Quick Win",
    title:   "5-Minute Journaling",
    body:    "Journaling just 5 minutes a day can reduce cortisol (stress hormone) levels by up to 25%. Write 3 things you're grateful for and 1 challenge you faced today.",
    color:   "from-amber-50 to-yellow-50",
    border:  "border-amber-100",
  },
];

const InsightSlider = () => {
  const [current, setCurrent] = useState(0);
  const total = SLIDES.length;

  const next = useCallback(() => setCurrent(c => (c + 1) % total), [total]);
  const prev = () => setCurrent(c => (c - 1 + total) % total);

  useEffect(() => {
    const t = setTimeout(next, 5000);
    return () => clearTimeout(t);
  }, [current, next]);

  const s = SLIDES[current];

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-card overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-50">
        <div>
          <h3 className="text-sm font-bold text-gray-800">Wellness Highlights</h3>
          <p className="text-xs text-gray-400">Curated insights for your journey</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={prev}
            className="w-8 h-8 rounded-lg border border-gray-200 hover:border-emerald-500 hover:text-emerald-700 text-gray-400 flex items-center justify-center transition-all duration-200"
          >
            <FaArrowLeft className="text-[10px]" />
          </button>
          <button
            onClick={next}
            className="w-8 h-8 rounded-lg border border-gray-200 hover:border-emerald-500 hover:text-emerald-700 text-gray-400 flex items-center justify-center transition-all duration-200"
          >
            <FaArrowRight className="text-[10px]" />
          </button>
        </div>
      </div>

      {/* Slide */}
      <div
        key={current}
        className={`p-6 bg-gradient-to-br ${s.color} border-t ${s.border} fade-in`}
      >
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-white border border-gray-100 shadow-card flex items-center justify-center flex-shrink-0">
            {s.icon}
          </div>
          <div className="flex-1 min-w-0">
            <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">{s.tag}</span>
            <h4 className="text-base font-bold text-gray-900 mb-1.5">{s.title}</h4>
            <p className="text-sm text-gray-600 leading-relaxed">{s.body}</p>
          </div>
        </div>
      </div>

      {/* Dots */}
      <div className="flex items-center justify-center gap-1.5 py-3 border-t border-gray-50">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`slider-dot ${i === current ? 'active' : ''}`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

const StatCard = ({ label, value, icon, iconBg, labelColor, delay }) => (
  <div
    className="bg-white rounded-2xl border border-gray-100 shadow-card hover:shadow-card-md transition-all duration-200 p-5 flex items-center justify-between fade-up"
    style={{ animationDelay: `${delay}ms` }}
  >
    <div>
      <p className={`text-xs font-bold uppercase tracking-wider mb-1 ${labelColor}`}>{label}</p>
      <p className="text-3xl font-extrabold text-gray-900">{value}</p>
    </div>
    <div className={`w-12 h-12 rounded-xl ${iconBg} flex items-center justify-center text-lg`}>
      {icon}
    </div>
  </div>
);

const PredictionHistory = () => {
  const { isLoggedIn, currentUser } = useAuth();
  const navigate = useNavigate();
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading]         = useState(true);

  useEffect(() => {
    const fetch_ = async () => {
      try {
        if (!currentUser?._id) {
          setPredictions([]);
          return;
        }

        const userId = parseInt(String(currentUser._id).slice(-6), 16);
        const res    = await fetch(`http://127.0.0.1:8000/predictions/${userId}`);
        const data   = await res.json();
        setPredictions(Array.isArray(data) ? data : data.predictions || []);
      } catch (e) { console.error(e); }
      setLoading(false);
    };
    fetch_();
  }, [currentUser]);

  const total        = predictions.length;
  const lowCount     = predictions.filter(p => p.risk?.toLowerCase().includes("low")).length;
  const modCount     = predictions.filter(p => p.risk?.toLowerCase().includes("moderate")).length;
  const highCount    = predictions.filter(p => p.risk?.toLowerCase().includes("high")).length;
  const firstName    = currentUser?.name?.split(' ')[0] || 'there';

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6" style={{ paddingTop: '80px' }}>
        <div className="max-w-sm w-full bg-white rounded-2xl border border-gray-100 shadow-card-md p-10 text-center fade-up">
          <div className="w-16 h-16 rounded-2xl bg-emerald-50 flex items-center justify-center mx-auto mb-5">
            <FaSignInAlt className="text-2xl text-emerald-700" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Sign in to continue</h2>
          <p className="text-sm text-gray-500 mb-6 leading-relaxed">
            Your wellness history is private and secure. Sign in to view your mental health insights.
          </p>
          <button onClick={() => navigate("/login")} className="btn-primary w-full">
            Sign In
          </button>
          <p className="text-xs text-gray-400 mt-4">
            No account?{' '}
            <button onClick={() => navigate('/register')} className="text-emerald-700 font-semibold hover:underline">
              Create one free
            </button>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50" style={{ paddingTop: '68px' }}>

      {/* Page header */}
      <div className="bg-white border-b border-gray-100 px-4 py-8 text-center">
        <span className="inline-block bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
          Wellness Dashboard
        </span>
        <h1 className="text-3xl font-extrabold text-gray-900 mb-1">
          Hello, {firstName} 👋
        </h1>
        <p className="text-gray-500 text-sm max-w-md mx-auto">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">

        {/* ── Stat Cards ──────────────────────────────────────────── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <StatCard label="Total Logs"    value={total}    icon={<FaChartBar className="text-gray-500" />}        iconBg="bg-gray-100"    labelColor="text-gray-500"    delay={0}   />
          <StatCard label="Low Risk"      value={lowCount} icon={<FaSmileBeam className="text-emerald-600" />}    iconBg="bg-emerald-50"  labelColor="text-emerald-700" delay={60}  />
          <StatCard label="Moderate Risk" value={modCount} icon={<FaExclamationTriangle className="text-amber-500" />} iconBg="bg-amber-50"   labelColor="text-amber-700"   delay={120} />
          <StatCard label="High Risk"     value={highCount}icon={<FaExclamationTriangle className="text-red-500" />}  iconBg="bg-red-50"     labelColor="text-red-600"     delay={180} />
        </div>

        {/* ── Two-column layout: Quick Actions + Slider ───────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">

          {/* Quick Actions */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-5 flex flex-col gap-3">
            <h3 className="text-sm font-bold text-gray-800 mb-1">Quick Actions</h3>

            <button
              onClick={() => navigate('/predict')}
              className="group flex items-center justify-between p-4 bg-emerald-700 hover:bg-emerald-800 rounded-xl transition-colors duration-200 text-left"
            >
              <div>
                <p className="text-white font-semibold text-sm">New Assessment</p>
                <p className="text-emerald-200 text-xs mt-0.5">Evaluate your mental state</p>
              </div>
              <FaArrowRight className="text-emerald-200 group-hover:translate-x-1 transition-transform duration-200 text-xs" />
            </button>

            <button
              onClick={() => navigate('/menu')}
              className="group flex items-center justify-between p-4 bg-gray-50 hover:bg-emerald-50 hover:border-emerald-200 border border-gray-200 rounded-xl transition-colors duration-200 text-left"
            >
              <div>
                <p className="text-gray-800 group-hover:text-emerald-800 font-semibold text-sm transition-colors">Talk to an Expert</p>
                <p className="text-gray-400 text-xs mt-0.5">Connect with therapists</p>
              </div>
              <FaArrowRight className="text-gray-300 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all duration-200 text-xs" />
            </button>

            <button
              onClick={() => navigate('/appointments/history')}
              className="group flex items-center justify-between p-4 bg-gray-50 hover:bg-emerald-50 hover:border-emerald-200 border border-gray-200 rounded-xl transition-colors duration-200 text-left"
            >
              <div>
                <p className="text-gray-800 group-hover:text-emerald-800 font-semibold text-sm transition-colors">Past Sessions</p>
                <p className="text-gray-400 text-xs mt-0.5">View appointment history</p>
              </div>
              <FaArrowRight className="text-gray-300 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all duration-200 text-xs" />
            </button>
          </div>

          {/* Slider — 2/3 width */}
          <div className="lg:col-span-2">
            <InsightSlider />
          </div>
        </div>

        {/* ── Assessment History Table ─────────────────────────────── */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-card overflow-hidden">

          {/* Table top bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-50">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center">
                <FaChartBar className="text-emerald-700 text-sm" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-gray-800">Assessment History</h2>
                <p className="text-xs text-gray-400">Your complete wellness timeline</p>
              </div>
            </div>
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
              {total} {total === 1 ? 'Record' : 'Records'}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-400 text-[11px] font-semibold uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-3.5">Date</th>
                  <th className="px-4 py-3.5">Risk</th>
                  <th className="px-4 py-3.5 text-center">Stress</th>
                  <th className="px-4 py-3.5 text-center">Anxiety</th>
                  <th className="px-4 py-3.5 text-center">Depression</th>
                  <th className="px-4 py-3.5 text-center">Finances</th>
                  <th className="px-4 py-3.5 text-right">Academic</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">

                {loading ? (
                  <tr>
                    <td colSpan={7} className="py-16 text-center">
                      <div className="inline-block w-7 h-7 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin mb-3" />
                      <p className="text-gray-400 text-sm">Loading your data…</p>
                    </td>
                  </tr>
                ) : predictions.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-20 text-center">
                      <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center mx-auto mb-4">
                        <FaBrain className="text-xl text-emerald-400" />
                      </div>
                      <p className="text-gray-600 font-semibold mb-1">No assessments yet</p>
                      <p className="text-gray-400 text-sm mb-5">Take your first assessment to start tracking your mental health.</p>
                      <button onClick={() => navigate('/predict')} className="btn-primary text-xs px-5 py-2">
                        Start Assessment
                      </button>
                    </td>
                  </tr>
                ) : (
                  predictions.map((item, i) => {
                    const r = getRisk(item.risk);
                    return (
                      <tr key={i} className={`hover:bg-gray-50/70 transition-colors duration-150 ${r?.row || ''}`}>

                        {/* Date */}
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center text-gray-400 flex-shrink-0">
                              <FaCalendarDay className="text-xs" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-800 text-sm">
                                {item.created_at ? new Date(item.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'N/A'}
                              </p>
                              <p className="text-[11px] text-gray-400">
                                {item.created_at ? new Date(item.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* Risk badge */}
                        <td className="px-4 py-4">
                          {r && <span className={r.cls + " inline-flex items-center gap-1 text-xs"}>{r.icon}{r.label}</span>}
                        </td>

                        {/* Scores */}
                        <td className="px-4 py-4 text-center">
                          <span className="font-semibold text-gray-700">{item.stress_level}<span className="text-gray-300 font-normal text-xs">/5</span></span>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className="font-semibold text-gray-700">{item.anxiety_score}<span className="text-gray-300 font-normal text-xs">/5</span></span>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className="font-semibold text-gray-700">{item.depression_score}<span className="text-gray-300 font-normal text-xs">/5</span></span>
                        </td>
                        <td className="px-4 py-4 text-center text-gray-500 text-sm">{item.financial_stress}</td>

                        {/* Academic */}
                        <td className="px-4 py-4 text-right">
                          <p className="font-bold text-gray-700 text-sm">{item.cgpa} <span className="text-[10px] text-gray-400 font-normal">CGPA</span></p>
                          <p className="text-[11px] text-gray-400">{item.semester_credit_load} cr.</p>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default PredictionHistory;