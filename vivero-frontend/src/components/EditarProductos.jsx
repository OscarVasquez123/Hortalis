import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function EditarProducto() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [tipo, setTipo] = useState("");
  const [cantidad, setCantidad] = useState("");
  const [precio, setPrecio] = useState("");
  const [fechaVencimiento, setFechaVencimiento] = useState("");
  const [categoria, setCategoria] = useState("");
  const [categorias, setCategorias] = useState([]);

  // cargar producto por id
  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/productos/${id}/`)
      .then((res) => res.json())
      .then((data) => {
        setNombre(data.nombre || "");
        setDescripcion(data.descripcion || "");
        setTipo(data.tipo || "");
        setCantidad(data.cantidad || "");
        setPrecio(data.precio || "");
        setFechaVencimiento(data.fecha_vencimiento || "");
        setCategoria(data.categoria_id || "");
      });
  }, [id]);

  // cargar categorías
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/categorias/")
      .then((res) => res.json())
      .then((data) => setCategorias(data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch(`http://127.0.0.1:8000/api/productos/${id}/`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nombre,
        descripcion,
        tipo,
        cantidad,
        precio,
        fecha_vencimiento: fechaVencimiento || null,
        categoria_id: categoria,
      }),
    });

    if (res.ok) {
      alert("✅ Producto actualizado con éxito");
      navigate("/");
    } else {
      alert("❌ Error al actualizar producto");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded shadow-md">
      <h2 className="text-xl font-bold mb-2">Editar Producto</h2>

      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        className="border p-2 w-full mb-2"
        required
      />

      <textarea
        placeholder="Descripción"
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
        className="border p-2 w-full mb-2"
      />

      {/* Tipo */}
      <select
        value={tipo}
        onChange={(e) => setTipo(e.target.value)}
        className="border p-2 w-full mb-2"
        required
      >
        <option value="">Selecciona un tipo</option>
        <option value="planta">Planta</option>
        <option value="tierra">Tierra</option>
        <option value="plaguicida">Plaguicida</option>
        <option value="fertilizante">Fertilizante</option>
        <option value="herramienta">Herramienta</option>
      </select>

      {/* Cantidad */}
      <input
        type="number"
        placeholder="Cantidad"
        value={cantidad}
        onChange={(e) => setCantidad(e.target.value)}
        className="border p-2 w-full mb-2"
        required
      />

      {/* Precio */}
      <input
        type="number"
        placeholder="Precio"
        value={precio}
        onChange={(e) => setPrecio(e.target.value)}
        className="border p-2 w-full mb-2"
        required
      />

      {/* Fecha de vencimiento */}
      <input
        type="date"
        value={fechaVencimiento}
        onChange={(e) => setFechaVencimiento(e.target.value)}
        className="border p-2 w-full mb-2"
      />

      {/* Categoría */}
      <select
        value={categoria}
        onChange={(e) => setCategoria(e.target.value)}
        className="border p-2 w-full mb-2"
        required
      >
        <option value="">Selecciona una categoría</option>
        {categorias.map((cat) => (
          <option key={cat.id} value={cat.id}>
            {cat.nombre}
          </option>
        ))}
      </select>

      <button
        type="submit"
        className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
      >
        Guardar cambios
      </button>
    </form>
  );
}
