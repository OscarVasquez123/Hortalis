import { useState, useEffect } from "react";
import { getCategorias, createProducto } from "../services/api";

export default function ProductoForm({ onProductoCreated }) {
  const [categorias, setCategorias] = useState([]);
  const [form, setForm] = useState({
    nombre: "",
    precio: "",
    stock: "",
    categoria: "",
  });

  useEffect(() => {
    getCategorias().then(setCategorias);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nuevo = await createProducto(form);
    setForm({ nombre: "", precio: "", stock: "", categoria: "" });
    onProductoCreated(nuevo);
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-white shadow rounded mb-4">
      <h2 className="text-lg font-bold mb-2">Crear Producto</h2>
      <input
        type="text"
        name="nombre"
        placeholder="Nombre"
        value={form.nombre}
        onChange={handleChange}
        className="border p-2 w-full rounded mb-2"
      />
      <input
        type="number"
        name="precio"
        placeholder="Precio"
        value={form.precio}
        onChange={handleChange}
        className="border p-2 w-full rounded mb-2"
      />
      <input
        type="number"
        name="stock"
        placeholder="Stock"
        value={form.stock}
        onChange={handleChange}
        className="border p-2 w-full rounded mb-2"
      />
      <select
        name="categoria"
        value={form.categoria}
        onChange={handleChange}
        className="border p-2 w-full rounded mb-2"
      >
        <option value="">Seleccione categoría</option>
        {categorias.map((cat) => (
          <option key={cat.id} value={cat.id}>
            {cat.nombre}
          </option>
        ))}
      </select>
      <button className="bg-green-500 text-white px-4 py-2 rounded">
        Guardar
      </button>
    </form>
  );
}
