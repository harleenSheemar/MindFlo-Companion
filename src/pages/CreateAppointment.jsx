import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const CreateAppointment = () => {
  const [experts, setExperts] = useState([]);
  const [expert, setExpert] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [concern, setConcern] = useState("");
  const navigate = useNavigate();

  // Fetch experts from backend
  useEffect(() => {
    fetch("http://localhost:5000/api/experts") // Make sure you have this route
      .then((res) => res.json())
      .then((data) => setExperts(data))
      .catch(console.error);
  }, []);

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!expert || !name || !email || !date || !concern) {
    alert("All fields are required");
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/api/appointments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        expert,
        name,
        email,
        date: new Date(date), // ✅ Convert to Date
        concern,
      }),
    });

    const data = await res.json();

    if (res.ok) {
      alert("Appointment created ✅");
      navigate("/appointments/history");
    } else {
      alert(data.message || "Failed to create appointment ❌");
    }
  } catch (err) {
    console.error(err);
    alert("Server error ❌");
  }
};

  return (
    <div className="p-6 max-w-md mx-auto bg-white shadow rounded">
      <h2 className="text-2xl font-bold mb-4">Book Appointment</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <select
          value={expert}
          onChange={(e) => setExpert(e.target.value)}
          className="border p-2 w-full rounded"
          required
        >
          <option value="">Select Expert</option>
          {experts.map((e) => (
            <option key={e._id} value={e._id}>
              {e.name}
            </option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 w-full rounded"
          required
        />

        <input
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2 w-full rounded"
          required
        />

        <input
          type="datetime-local"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border p-2 w-full rounded"
          required
        />

        <textarea
          placeholder="Your Concern"
          value={concern}
          onChange={(e) => setConcern(e.target.value)}
          className="border p-2 w-full rounded"
          required
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded w-full"
        >
          Book Appointment
        </button>
      </form>
    </div>
  );
};

export default CreateAppointment;