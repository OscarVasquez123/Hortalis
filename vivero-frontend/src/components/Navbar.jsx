// src/components/Navbar.jsx
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="bg-green-600 p-4 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <h1 className="text-white font-bold text-xl">🌱Hortalis</h1>
        <div className="flex gap-4">
          <Link
            to="/panel"
            className="text-white hover:bg-green-700 px-3 py-2 rounded-md transition"
          >
            Panel
          </Link>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition"
          >
            Cerrar Sesión
          </button>
        </div>
      </div>
    </nav>
  );
}
