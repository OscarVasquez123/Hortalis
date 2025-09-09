import { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  Navigate,
} from "react-router-dom";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import Dashboard from "./pages/Dashboard";
import ListaProductos from "./pages/ListaProductos";
import CrearProductos from "./pages/CrearProductos";
import EditarProductos from "./components/EditarProductos"; // <- lo tienes en components
import PasswordResetRequest from "./pages/PasswordResetRequest";
import PasswordResetConfirm from "./pages/PasswordResetConfirm";

// Componente que protege rutas privadas
function PrivateRoute({ children, usuario }) {
  return usuario ? children : <Navigate to="/login" replace />;
}

export default function App() {
  const [usuario, setUsuario] = useState(null);

  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <h1 className="text-3xl font-bold text-center p-6 bg-green-700 text-white">
          Vivero
        </h1>

        {/* Menú visible solo si hay sesión */}
        {usuario && (
          <nav className="flex justify-center gap-4 p-4 bg-green-200">
            <Link to="/panel" className="text-green-800 font-semibold">
              Panel
            </Link>
            <Link to="/productos" className="text-green-800 font-semibold">
              Lista Productos
            </Link>
            <Link to="/crear" className="text-green-800 font-semibold">
              Crear Producto
            </Link>
            <button
              onClick={() => setUsuario(null)}
              className="text-red-600 font-semibold"
            >
              Cerrar sesión
            </button>
          </nav>
        )}

        <Routes>
          {/* Rutas públicas */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login onLogin={setUsuario} />} />
          <Route
            path="/registro"
            element={<Registro onRegistro={setUsuario} />}
          />

          {/* Recuperación de contraseña */}
          <Route path="/password-reset/request" element={<PasswordResetRequest />} />
          <Route path="/password-reset/confirm" element={<PasswordResetConfirm />} />

          {/* Rutas privadas */}
          <Route
            path="/panel"
            element={
              <PrivateRoute usuario={usuario}>
                <Dashboard usuario={usuario} />
              </PrivateRoute>
            }
          />
          <Route
            path="/productos"
            element={
              <PrivateRoute usuario={usuario}>
                <ListaProductos />
              </PrivateRoute>
            }
          />
          <Route
            path="/crear"
            element={
              <PrivateRoute usuario={usuario}>
                <CrearProductos />
              </PrivateRoute>
            }
          />
          <Route
            path="/editar/:id"
            element={
              <PrivateRoute usuario={usuario}>
                <EditarProductos />
              </PrivateRoute>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}
