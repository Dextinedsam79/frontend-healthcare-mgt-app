function PatientList({ patients }) {
  return (
    <table className="w-full border">
      <thead className="bg-gray-100">
        <tr>
          <th className="th">Name</th>
          <th className="th">Email</th>
          <th className="th">Phone</th>
        </tr>
      </thead>
      <tbody>
        {patients.map((p) => (
          <tr key={p.id} className="border-t">
            <td className="td">{p.name}</td>
            <td className="td">{p.email}</td>
            <td className="td">{p.phone}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default PatientList;
