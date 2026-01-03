import { useState } from "react";
import api from "../../api/api";

function AppointmentForm({ onSaved }) {
  const [data, setData] = useState({
    patientId: "",
    doctorId: "",
    date: "",
  });

  const submit = async (e) => {
    e.preventDefault();
    await api.post("/appointments/book", null, { params: data });
    onSaved();
  };

  return (
    <form onSubmit={submit} className="grid grid-cols-3 gap-4 mb-6">
      <input
        className="input"
        placeholder="Patient ID"
        onChange={(e) => setData({ ...data, patientId: e.target.value })}
      />

      <input
        className="input"
        placeholder="Doctor ID"
        onChange={(e) => setData({ ...data, doctorId: e.target.value })}
      />

      <input
        type="date"
        className="input"
        onChange={(e) => setData({ ...data, date: e.target.value })}
      />

      <button className="col-span-3 bg-purple-600 text-white py-2 rounded">
        Book Appointment
      </button>
    </form>
  );
}

export default AppointmentForm;
