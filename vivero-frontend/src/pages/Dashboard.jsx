// src/pages/Dashboard.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/axiosConfig";
import CategoriaForm from "../components/CategoriaForm";
import { getCategorias } from "../services/api";

export default function Dashboard() {
  const [categorias, setCategorias] = useState([]);
  const [viveros, setViveros] = useState([]);
  const [nombreViveroPrincipal, setNombreViveroPrincipal] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    cargarCategorias();
    cargarViveros();
  }, []);

  // --- Cargar categorías ---
  const cargarCategorias = async () => {
    try {
      const data = await getCategorias();
      setCategorias(data);
    } catch (err) {
      console.error("Error cargando categorías:", err);
    }
  };

  // --- Cargar viveros ---
  const cargarViveros = async () => {
    try {
      const res = await api.get("mis-viveros/"); // Endpoint que creamos en Django
      setViveros(res.data);

      // Si el usuario tiene al menos un vivero, mostramos el primero como "principal"
      if (res.data.length > 0) {
        setNombreViveroPrincipal(res.data[0].nombre);
      }
    } catch (err) {
      console.error("Error cargando viveros:", err);
    }
  };

  // --- Cerrar sesión ---
  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    navigate("/login");
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Nombre del vivero principal */}
      {nombreViveroPrincipal && (
        <h2 className="text-2xl font-bold text-gray-700 dark:text-gray-200 mb-4 text-center">
          Bienvenido al vivero: {nombreViveroPrincipal}
        </h2>
      )}

      <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-6 text-center">
        Panel de Usuario
      </h1>

      {/* Botones de navegación */}
      <div className="flex flex-wrap justify-center gap-4 mb-8">
        <button
          onClick={() => navigate("/productos")}
          className="bg-gradient-to-r from-green-400 to-green-500 text-white px-5 py-2 rounded-2xl shadow-md hover:from-green-500 hover:to-green-600 transition-all"
        >
          Lista Productos
        </button>
        <button
          onClick={() => navigate("/crear")}
          className="bg-gradient-to-r from-blue-400 to-blue-500 text-white px-5 py-2 rounded-2xl shadow-md hover:from-blue-500 hover:to-blue-600 transition-all"
        >
          Crear Producto
        </button>
        <button
          onClick={handleLogout}
          className="bg-gradient-to-r from-red-400 to-red-500 text-white px-5 py-2 rounded-2xl shadow-md hover:from-red-500 hover:to-red-600 transition-all"
        >
          Cerrar Sesión
        </button>
      </div>

      {/* Crear categoría */}
      <div className="mb-8">
        <CategoriaForm onCategoriaCreated={cargarCategorias} />
      </div>

      {/* Lista de categorías */}
      <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-4">
        Categorías
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-8">
        {categorias.map((c) => (
          <div
            key={c.id}
            className="p-4 bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl transition-shadow"
          >
            {c.nombre}
          </div>
        ))}
      </div>

      {/* Lista de viveros */}
      <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-4">
        Viveros Asociados
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {viveros.map((v) => (
          <div
            key={v.id}
            className="p-4 bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl transition-shadow"
          >
            {v.nombre}
          </div>
        ))}
      </div>
    </div>
  );
}
