// src/components/Navbar.jsx
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center shadow-md">
      {/* Logo */}
      <div className="text-2xl font-bold">
        <Link to="/">🏡 Airbnb Clone</Link>
      </div>

      {/* Navigation Links */}
      <div className="space-x-6">
        <Link to="/" className="hover:text-red-400">Home</Link>
        <Link to="/listings" className="hover:text-red-400">Listings</Link>
        <Link to="/about" className="hover:text-red-400">About</Link>
        <Link to="/contact" className="hover:text-red-400">Contact</Link>
      </div>
    </nav>
  );
}
