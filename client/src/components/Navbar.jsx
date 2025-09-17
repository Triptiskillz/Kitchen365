import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { getToken, logoutUser } from "../api/authApi";

export default function Navbar() {
  const navigate = useNavigate();
  const token = getToken();

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  return (
    <nav className="flex justify-between items-center px-6 py-3 bg-gray-800 text-white">
      <Link to="/" className="text-xl font-bold hover:text-gray-300">
        🛒 My Shop
      </Link>

      <div className="flex items-center gap-4">
        {token ? (
          <button
            onClick={handleLogout}
            className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
          >
            Logout
          </button>
        ) : (
          <Link
            to="/login"
            className="bg-blue-500 px-3 py-1 rounded hover:bg-blue-600"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}
