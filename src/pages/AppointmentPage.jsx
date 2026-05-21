import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../utils/api";
import {
  FaGlobe,
  FaUserMd,
  FaStar,
  FaCalendarAlt,
  FaCommentDots,
  FaUser,
  FaEnvelope,
  FaSpinner,
  FaCalendarCheck,
  FaLock,
} from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

const categoryColors = {
  anxiety: "bg-purple-50 text-purple-700",
  depression: "bg-blue-50 text-blue-700",
  lifestyle: "bg-green-50 text-green-700",
  mindfulness: "bg-yellow-50 text-yellow-700",
};

const inputClass =
  "w-full px-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition";

const AppointmentPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();

  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    date: "",
    concern: "",
  });

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const response = await api.get(`/menu/${id}`);
        setDoctor(response.data.data);
      } catch (error) {
        console.error("Doctor fetch error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDoctor();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const res = await api.post("/appointments", {
          expert: doctor._id,
          name: formData.name,
          email: formData.email,
          date: formData.date,
          concern: formData.concern,
      });

      const data = res.data;
      if (data.success) {
        navigate(`/payment/${data.appointment._id}`);
      } else {
        alert("Failed to create appointment. Please try again.");
      }
    } catch (err) {
      console.error("ERROR:", err);
    } finally {
      setSubmitting(false);
    }
  };

  // ── Loading State ──────────────────────────────────────────────
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-3">
        <FaSpinner className="animate-spin text-emerald-600 text-3xl" />
        <p className="text-sm text-gray-400">Loading expert details...</p>
      </div>
    );
  }

  if (!doctor) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-400 text-sm">Expert not found.</p>
      </div>
    );
  }

  const badgeColor = categoryColors[doctor.category] || "bg-gray-100 text-gray-600";

  // ── Main Page ──────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero */}
      <div className="bg-white border-b border-gray-100 pt-24 pb-10">
        <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center sm:items-start gap-7">

          {/* Avatar */}
          <div className="relative shrink-0">
            <img
              src={doctor.image}
              alt={doctor.name}
              className="w-28 h-28 rounded-2xl object-cover ring-4 ring-emerald-50 shadow-sm"
            />
            <span className="absolute bottom-1.5 right-1.5 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full" />
          </div>

          {/* Info */}
          <div className="text-center sm:text-left">
            <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full capitalize mb-2 ${badgeColor}`}>
              {doctor.category}
            </span>
            <h1 className="text-2xl font-bold text-gray-900">{doctor.name}</h1>
            <p className="text-gray-500 text-sm mt-0.5">
              {doctor.experience}+ years experience
            </p>

            {/* Stars */}
            <div className="flex items-center gap-0.5 mt-2 justify-center sm:justify-start">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} size={12} className="text-yellow-400" />
              ))}
              <span className="text-xs text-gray-400 ml-1">(4.9)</span>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-3 justify-center sm:justify-start">
              {doctor.languages && (
                <span className="flex items-center gap-1 text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                  <FaGlobe size={10} className="text-emerald-500" />
                  {doctor.languages.join(", ")}
                </span>
              )}
              {doctor.sessionType && (
                <span className="flex items-center gap-1 text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full capitalize">
                  <FaUserMd size={10} className="text-emerald-500" />
                  {doctor.sessionType} session
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-5xl mx-auto px-6 py-10 grid md:grid-cols-2 gap-8">

        {/* Left – About */}
        <div className="space-y-5">
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
              About the Expert
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed">{doctor.description}</p>
          </div>

          {doctor.expertise && doctor.expertise.length > 0 && (
            <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
              <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
                Areas of Expertise
              </h2>
              <div className="flex flex-wrap gap-2">
                {doctor.expertise.map((exp, i) => (
                  <span
                    key={i}
                    className="text-xs bg-emerald-50 text-emerald-700 border border-emerald-100 px-3 py-1 rounded-full font-medium"
                  >
                    {exp}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right – Booking Form */}
        <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
          <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-6">
            Book an Appointment
          </h2>

          {isLoggedIn ? (
            <div className="space-y-4">

              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">
                  <FaUser className="inline mr-1 text-emerald-500" size={10} />
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="Full name"
                  value={formData.name}
                  onChange={handleChange}
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">
                  <FaEnvelope className="inline mr-1 text-emerald-500" size={10} />
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">
                  <FaCalendarAlt className="inline mr-1 text-emerald-500" size={10} />
                  Preferred Date
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">
                  <FaCommentDots className="inline mr-1 text-emerald-500" size={10} />
                  Your Concern
                </label>
                <textarea
                  name="concern"
                  placeholder="Briefly describe what you'd like to discuss..."
                  value={formData.concern}
                  onChange={handleChange}
                  rows={4}
                  className={inputClass}
                  required
                />
              </div>

              <button
                type="button"
                onClick={handleSubmit}
                disabled={submitting}
                className="w-full flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white text-sm font-semibold py-3 rounded-xl transition-colors mt-2"
              >
                {submitting ? (
                  <><FaSpinner className="animate-spin" /> Booking...</>
                ) : (
                  <><FaCalendarCheck size={13} /> Confirm Appointment</>
                )}
              </button>
            </div>
          ) : (
            // Not logged in
            <div className="flex flex-col items-center text-center py-10 px-4">
              <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                <FaLock className="text-gray-400 text-xl" />
              </div>
              <h3 className="text-base font-semibold text-gray-800 mb-1">Sign in required</h3>
              <p className="text-sm text-gray-400 mb-6 max-w-xs">
                Please log in to book an appointment with this expert.
              </p>
              <button
                onClick={() => navigate("/login")}
                className="bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold px-6 py-2.5 rounded-xl transition-colors"
              >
                Sign In to Book
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AppointmentPage;