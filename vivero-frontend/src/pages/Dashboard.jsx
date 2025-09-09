import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import CategoriaForm from "../components/CategoriaForm";
import { getCategorias } from "../services/api";

export default function Dashboard() {
  const [categorias, setCategorias] = useState([]);
  const [viveros, setViveros] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    cargarCategorias();
    cargarViveros();
  }, []);

  const cargarCategorias = async () => {
    const data = await getCategorias();
    setCategorias(data);
  };

  const cargarViveros = async () => {
    if (token) {
      try {
        const res = await axios.get("http://127.0.0.1:8000/api/viveros/", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setViveros(res.data);
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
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
          onClick={() => navigate("/crear-producto")}
          className="bg-gradient-to-r from-blue-400 to-blue-500 text-white px-5 py-2 rounded-2xl shadow-md hover:from-blue-500 hover:to-blue-600 transition-all"
        >
          Crear Producto
        </button>
        <button
          className="bg-gradient-to-r from-red-400 to-red-500 text-white px-5 py-2 rounded-2xl shadow-md hover:from-red-500 hover:to-red-600 transition-all"
          onClick={() => {
            localStorage.removeItem("token");
            navigate("/login");
          }}
        >
          Cerrar Sesión
        </button>
      </div>

      {/* Crear categoría */}
      <div className="mb-8">
        <CategoriaForm onCategoriaCreated={cargarCategorias} />
      </div>

      {/* Lista de categorías */}
      <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-4">Categorías</h2>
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
      <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-4">Viveros</h2>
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
