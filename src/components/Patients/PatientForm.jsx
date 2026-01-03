import { useState } from "react";
import api from "../../api/api";

function PatientForm({ onSaved }) {
  const [form, setForm] = useState({
    name: "",
    age: "",
    email: "",
    phone: "",
    medicalHistory: "",
  });

  const submit = async (e) => {
    e.preventDefault();
    await api.post("/patients", form);
    onSaved();
    setForm({ name: "", age: "", email: "", phone: "", medicalHistory: "" });
  };

  return (
    <form onSubmit={submit} className="grid grid-cols-2 gap-4 mb-6">
      <input
        className="input"
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <input
        className="input"
        placeholder="Age"
        value={form.age}
        onChange={(e) => setForm({ ...form, age: e.target.value })}
      />

      <input
        className="input"
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />

      <input
        className="input"
        placeholder="Phone"
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
      />

      <input
        className="input col-span-2"
        placeholder="Medical History"
        value={form.medicalHistory}
        onChange={(e) => setForm({ ...form, medicalHistory: e.target.value })}
      />

      <button className="col-span-2 bg-blue-600 text-white py-2 rounded">
        Save Patient
      </button>
    </form>
  );
}

export default PatientForm;
