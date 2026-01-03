import { useEffect, useState } from "react";
import api from "../api/api";
import PageWrapper from "../components/layout/PageWrapper";
import AppointmentForm from "../components/appointments/AppointmentForm";
import AppointmentList from "../components/appointments/AppointmentList";

function AppointmentsPage() {
  const [appointments, setAppointments] = useState([]);

  const loadAppointments = async () => {
    const res = await api.get("/appointments");
    setAppointments(res.data);
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  return (
    <PageWrapper title="Appointments">
      <AppointmentForm onSaved={loadAppointments} />
      <AppointmentList appointments={appointments} />
    </PageWrapper>
  );
}

export default AppointmentsPage;
