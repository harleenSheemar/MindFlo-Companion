import { useEffect, useState } from "react";
import AppointmentCard from "../components/AppointmentCard";

const Appointments = () => {
  const [data, setData] = useState([]);

  const fetchData = async () => {
    const res = await fetch("http://localhost:5000/api/appointments/active");
    const d = await res.json();
    setData(d.appointments);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <h2>My Appointments</h2>

      {data.map((a) => (
        <AppointmentCard key={a._id} appointment={a} refresh={fetchData} />
      ))}
    </div>
  );
};

export default Appointments;