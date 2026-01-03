import { useEffect, useState } from "react";
import api from "../api/api";
import PageWrapper from "../components/layout/PageWrapper";
import PatientForm from "../components/Patients/PatientForm";
import PatientList from "../components/Patients/PatientList";

function PatientsPage() {
  const [patients, setPatients] = useState([]);

  const loadPatients = async () => {
    const res = await api.get("/patients");
    setPatients(res.data);
  };

  useEffect(() => {
    loadPatients();
  }, []);

  return (
    <PageWrapper title="Patients">
      <PatientForm onSaved={loadPatients} />
      <PatientList patients={patients} />
    </PageWrapper>
  );
}

export default PatientsPage;
