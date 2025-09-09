const API_URL = "http://127.0.0.1:8000/api";

export async function getCategorias() {
  const res = await fetch(`${API_URL}/categorias/`);
  return res.json();
}

export async function getProductos() {
  const res = await fetch(`${API_URL}/productos/`);
  return res.json();
}

export async function createCategoria(nombre) {
  const res = await fetch(`${API_URL}/categorias/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nombre }),
  });
  return res.json();
}

export async function createProducto(producto) {
  const res = await fetch(`${API_URL}/productos/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(producto),
  });
  return res.json();
}
