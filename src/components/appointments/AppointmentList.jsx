function AppointmentList({ appointments }) {
  return (
    <ul className="space-y-2">
      {appointments.map((a) => (
        <li key={a.id} className="border p-3 rounded">
          Patient: {a.patient.name} <br />
          Doctor: {a.doctor.name} <br />
          <span className="text-sm text-gray-600">
            {new Date(a.appointmentDate).toLocaleString()}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default AppointmentList;
