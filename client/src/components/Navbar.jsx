import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm py-4 px-6 flex justify-between items-center">
      <Link to="/" className="font-bold text-xl text-green-600">FinGrow</Link>
      <div className="space-x-4">
        <Link to="/login" className="text-gray-700 hover:text-green-600">Login</Link>
        <Link to="/register" className="text-gray-700 hover:text-green-600">Register</Link>
        <Link to="/dashboard" className="text-gray-700 hover:text-green-600">Dashboard</Link>
      </div>
    </nav>
  );
}
