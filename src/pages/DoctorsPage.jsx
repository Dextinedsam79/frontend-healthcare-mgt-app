import { useEffect, useState } from "react";
import api from "../api/api";
import PageWrapper from "../components/layout/PageWrapper";
import DoctorForm from "../components/doctors/DoctorForm";
import DoctorList from "../components/doctors/DoctorList";

function DoctorsPage() {
  const [doctors, setDoctors] = useState([]);

  const loadDoctors = async () => {
    const res = await api.get("/doctors");
    setDoctors(res.data);
  };

  useEffect(() => {
    loadDoctors();
  }, []);

  return (
    <PageWrapper title="Doctors">
      <DoctorForm onSaved={loadDoctors} />
      <DoctorList doctors={doctors} />
    </PageWrapper>
  );
}

export default DoctorsPage;
