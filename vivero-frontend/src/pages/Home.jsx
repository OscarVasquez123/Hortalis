import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6">
      <h1 className="text-3xl font-bold">Bienvenido al sistema de vivero</h1>
      <div className="flex gap-4">
        <Link
          to="/login"
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          Iniciar sesión
        </Link>
        <Link
          to="/registro"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Crear cuenta
        </Link>
      </div>
    </div>
  );
}
