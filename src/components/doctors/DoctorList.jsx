function DoctorList({ doctors }) {
  return (
    <ul className="space-y-2">
      {doctors.map((d) => (
        <li key={d.id} className="border p-3 rounded flex justify-between">
          <span>
            {d.name} — {d.specialization}
          </span>
          <span className={d.isAvailable ? "text-green-600" : "text-red-600"}>
            {d.isAvailable ? "Available" : "Unavailable"}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default DoctorList;
