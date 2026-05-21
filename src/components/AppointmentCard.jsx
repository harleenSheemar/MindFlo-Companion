import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AppointmentCard = ({ appointment }) => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="border p-4 rounded mb-3 shadow">
      
      <p><b>Expert:</b> {appointment.expert?.name}</p>
      <p><b>Date:</b> {new Date(appointment.date).toLocaleString()}</p>

      {/* STATUS */}
      <p>
        <b>Status:</b>{" "}
        {appointment.paymentStatus === "completed"
          ? "Paid"
          : appointment.paymentStatus === "pending"
          ? "Pending Payment"
          : "Failed"}
      </p>

      {/* Toggle */}
      <button onClick={() => setOpen(!open)}>
        {open ? "Hide Details" : "View Details"}
      </button>

      {open && (
        <div className="mt-2">
          <p><b>Concern:</b> {appointment.concern}</p>

          {/* REDIRECT TO PAYMENT PAGE */}
          {appointment.paymentStatus === "pending" && (
            <button
              onClick={() => navigate(`/payment/${appointment._id}`)}
              className="mt-2 bg-blue-500 text-white px-3 py-1 rounded"
            >
              Proceed to Payment
            </button>
          )}
        </div>
      )}

    </div>
  );
};

export default AppointmentCard;