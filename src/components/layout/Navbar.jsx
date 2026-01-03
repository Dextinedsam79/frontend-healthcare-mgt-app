import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-700 text-white px-6 py-4 flex gap-6">
      <Link to="/patients" className="hover:underline">
        Patients
      </Link>
      <Link to="/doctors" className="hover:underline">
        Doctors
      </Link>
      <Link to="/appointments" className="hover:underline">
        Appointments
      </Link>
    </nav>
  );
}

export default Navbar;
