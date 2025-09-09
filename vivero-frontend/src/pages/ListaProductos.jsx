import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ListaProductos() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [vista, setVista] = useState("tarjetas"); // 'tarjetas' o 'lista'
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/productos/")
      .then((res) => res.json())
      .then((data) => {
        setProductos(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error cargando productos:", err);
        setLoading(false);
      });
  }, []);

  const updateCantidad = async (id, nuevaCantidad) => {
    const res = await fetch(`http://127.0.0.1:8000/api/productos/${id}/`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cantidad: nuevaCantidad }),
    });
    if (res.ok) {
      setProductos((prev) =>
        prev.map((p) => (p.id === id ? { ...p, cantidad: nuevaCantidad } : p))
      );
    }
  };

  const deleteProduct = async (id) => {
    const res = await fetch(`http://127.0.0.1:8000/api/productos/${id}/`, {
      method: "DELETE",
    });
    if (res.ok) {
      setProductos((prev) => prev.filter((p) => p.id !== id));
    }
  };

  if (loading) {
    return <p className="text-center text-gray-500 mt-10">Cargando productos...</p>;
  }

  const getStockColor = (cantidad) => {
    if (cantidad <= 5) return "bg-red-400";
    if (cantidad <= 10) return "bg-yellow-400";
    return "bg-green-400";
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Tabs */}
      <div className="flex justify-center gap-4 mb-6">
        <button
          onClick={() => setVista("tarjetas")}
          className={`px-5 py-2 rounded-2xl font-semibold transition-all ${
            vista === "tarjetas"
              ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          Tarjetas
        </button>
        <button
          onClick={() => setVista("lista")}
          className={`px-5 py-2 rounded-2xl font-semibold transition-all ${
            vista === "lista"
              ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          Lista
        </button>
      </div>

      {/* Vista Tarjetas */}
      {vista === "tarjetas" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {productos.map((producto) => {
            const cantidadActual = Number(producto.cantidad) || 0;
            return (
              <div
                key={producto.id}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden flex flex-col hover:shadow-2xl transition-shadow duration-300"
              >
                {producto.imagen && (
                  <div className="overflow-hidden h-48">
                    <img
                      src={`http://127.0.0.1:8000${producto.imagen}`}
                      alt={producto.nombre}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                  </div>
                )}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
                      {producto.nombre}
                    </h2>
                    <p className="text-green-600 font-bold text-lg">${producto.precio}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-gray-500 text-sm">Stock:</span>
                      <div className={`h-2 flex-1 rounded-full ${getStockColor(cantidadActual)}`}></div>
                      <span className="font-bold">{cantidadActual}</span>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <button
                      className="flex-1 bg-gradient-to-r from-green-400 to-green-500 text-white rounded-lg py-2 hover:from-green-500 hover:to-green-600 transition-all"
                      onClick={() => updateCantidad(producto.id, cantidadActual + 1)}
                    >
                      ➕
                    </button>
                    <button
                      className="flex-1 bg-gradient-to-r from-yellow-400 to-yellow-500 text-white rounded-lg py-2 hover:from-yellow-500 hover:to-yellow-600 transition-all disabled:opacity-50"
                      onClick={() =>
                        updateCantidad(producto.id, Math.max(0, cantidadActual - 1))
                      }
                      disabled={cantidadActual <= 0}
                    >
                      ➖
                    </button>
                    <button
                      className="flex-1 bg-gradient-to-r from-red-400 to-red-500 text-white rounded-lg py-2 hover:from-red-500 hover:to-red-600 transition-all"
                      onClick={() => deleteProduct(producto.id)}
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Vista Lista */}
      {vista === "lista" && (
        <ul className="space-y-4">
          {productos.map((producto) => (
            <li
              key={producto.id}
              className="flex justify-between items-center p-4 bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl transition-shadow"
            >
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-gray-100">{producto.nombre}</h3>
                <p className="text-gray-500">Precio: ${producto.precio} | Stock: {producto.cantidad}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => navigate(`/editar/${producto.id}`)}
                  className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-white px-4 py-2 rounded-lg hover:from-yellow-500 hover:to-yellow-600 transition-all"
                >
                  Editar
                </button>
                <button
                  onClick={() => deleteProduct(producto.id)}
                  className="bg-gradient-to-r from-red-400 to-red-500 text-white px-4 py-2 rounded-lg hover:from-red-500 hover:to-red-600 transition-all"
                >
                  Eliminar
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
