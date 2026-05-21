import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";
import {
  FaCalendarCheck, FaUser, FaClock, FaRupeeSign,
  FaCheckCircle, FaTimesCircle, FaHourglassHalf, FaArrowRight
} from "react-icons/fa";

const statusStyle = (status) => {
  if (status === "completed") return {
    cls:   "bg-emerald-50 text-emerald-700 border border-emerald-200",
    icon:  <FaCheckCircle className="text-emerald-500 text-xs" />,
    label: "Paid",
  };
  if (status === "failed") return {
    cls:   "bg-red-50 text-red-600 border border-red-200",
    icon:  <FaTimesCircle className="text-red-500 text-xs" />,
    label: "Failed",
  };
  return {
    cls:   "bg-amber-50 text-amber-700 border border-amber-200",
    icon:  <FaHourglassHalf className="text-amber-500 text-xs" />,
    label: "Pending",
  };
};

const AppointmentHistory = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading]           = useState(true);
  const { isLoggedIn }                  = useAuth();
  const navigate                        = useNavigate();

  useEffect(() => {
    const fetch_ = async () => {
      if (!isLoggedIn) {
        setAppointments([]);
        setLoading(false);
        return;
      }

      try {
        const res  = await api.get("/appointments/history");
        const data = res.data;
        setAppointments(Array.isArray(data) ? data : []);
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    };
    fetch_();
  }, [isLoggedIn]);

  return (
    <div className="min-h-screen bg-gray-50" style={{ paddingTop: '68px' }}>

      {/* Page header */}
      <div className="bg-white border-b border-gray-100 px-4 py-8 text-center">
        <span className="inline-block bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
          Sessions
        </span>
        <h1 className="text-3xl font-extrabold text-gray-900 mb-1">Appointment History</h1>
        <p className="text-gray-500 text-sm max-w-md mx-auto">
          All your past and upcoming therapy sessions with certified experts.
        </p>
      </div>

      <div className="max-w-3xl mx-auto px-4 md:px-6 py-8">

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-8 h-8 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin mb-3" />
            <p className="text-gray-400 text-sm">Loading appointments…</p>
          </div>
        ) : appointments.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-12 text-center fade-up">
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center mx-auto mb-4">
              <FaCalendarCheck className="text-xl text-emerald-400" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">No sessions yet</h3>
            <p className="text-gray-400 text-sm mb-6 max-w-xs mx-auto leading-relaxed">
              Book your first appointment with a certified mental health professional.
            </p>
            <button onClick={() => navigate('/menu')} className="btn-primary text-xs">
              Browse Experts
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {appointments.map((a, i) => {
              const s   = statusStyle(a.paymentStatus);
              const dt  = a.date ? new Date(a.date) : null;
              return (
                <div key={a._id || i} className="bg-white rounded-2xl border border-gray-100 shadow-card hover:shadow-card-md transition-all duration-200 overflow-hidden fade-up" style={{ animationDelay: `${i * 40}ms` }}>
                  {/* Top accent */}
                  <div className="h-0.5 w-full bg-gradient-to-r from-emerald-400 to-teal-500" />

                  <div className="p-5">
                    {/* Expert row */}
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-emerald-700 flex items-center justify-center flex-shrink-0">
                          <FaUser className="text-white text-sm" />
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-900 text-sm">{a.expert?.name || "Mental Health Expert"}</h3>
                          {a.concern && (
                            <p className="text-xs text-gray-400 mt-0.5">
                              {a.concern}
                            </p>
                          )}
                        </div>
                      </div>

                      <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold flex-shrink-0 ${s.cls}`}>
                        {s.icon} {s.label}
                      </span>
                    </div>

                    {/* Detail chips */}
                    <div className="flex flex-wrap gap-3 pt-3 border-t border-gray-50">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-gray-100 flex items-center justify-center">
                          <FaClock className="text-gray-400 text-[10px]" />
                        </div>
                        <div>
                          <p className="text-[10px] text-gray-400 uppercase font-semibold tracking-wider">Date</p>
                          <p className="text-xs font-semibold text-gray-700">
                            {dt ? dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'N/A'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-emerald-50 flex items-center justify-center">
                          <FaRupeeSign className="text-emerald-600 text-[10px]" />
                        </div>
                        <div>
                          <p className="text-[10px] text-gray-400 uppercase font-semibold tracking-wider">Amount</p>
                          <p className="text-xs font-semibold text-gray-700">₹{a.amount || "1770.00"}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            <button
              onClick={() => navigate('/menu')}
              className="btn-outline mt-2 self-start gap-2"
            >
              <FaCalendarCheck className="text-xs" />
              Book Another Session
              <FaArrowRight className="text-xs" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AppointmentHistory;