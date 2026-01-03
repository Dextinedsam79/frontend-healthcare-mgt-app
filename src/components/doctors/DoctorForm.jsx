import { useState } from "react";
import api from "../../api/api";

function DoctorForm({ onSaved }) {
  const [doctor, setDoctor] = useState({
    name: "",
    specialization: "",
    isAvailable: true,
  });

  const submit = async (e) => {
    e.preventDefault();
    await api.post("/doctors", doctor);
    onSaved();
  };

  return (
    <form onSubmit={submit} className="grid grid-cols-2 gap-4 mb-6">
      <input
        className="input"
        placeholder="Doctor Name"
        onChange={(e) => setDoctor({ ...doctor, name: e.target.value })}
      />

      <input
        className="input"
        placeholder="Specialization"
        onChange={(e) =>
          setDoctor({ ...doctor, specialization: e.target.value })
        }
      />

      <button className="col-span-2 bg-green-600 text-white py-2 rounded">
        Save Doctor
      </button>
    </form>
  );
}

export default DoctorForm;
