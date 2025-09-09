import { useState } from "react";
import { createCategoria } from "../services/api";

export default function CategoriaForm({ onCategoriaCreated }) {
  const [nombre, setNombre] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!nombre) return;
    const nueva = await createCategoria(nombre);
    setNombre("");
    onCategoriaCreated(nueva);
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-white shadow rounded mb-4">
      <h2 className="text-lg font-bold mb-2">Crear Categoría</h2>
      <input
        type="text"
        placeholder="Nombre de la categoría"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        className="border p-2 w-full rounded mb-2"
      />
      <button className="bg-blue-500 text-white px-4 py-2 rounded">
        Guardar
      </button>
    </form>
  );
}
