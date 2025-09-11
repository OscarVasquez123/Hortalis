import { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import Dashboard from "./pages/Dashboard";
import ListaProductos from "./pages/ListaProductos";
import CrearProductos from "./pages/CrearProductos";
import EditarProductos from "./components/EditarProductos";
import PasswordResetRequest from "./pages/PasswordResetRequest";
import PasswordResetConfirm from "./pages/PasswordResetConfirm";

// Navbar
import Navbar from "./components/Navbar";

// Componente que protege rutas privadas
function PrivateRoute({ children }) {
  const usuario = localStorage.getItem("usuario");
  return usuario ? children : <Navigate to="/login" replace />;
}

// Wrapper para mostrar navbar solo en rutas privadas
function Layout({ usuario, onLogout, children }) {
  const location = useLocation();

  // Definir en qué rutas quieres mostrar el navbar
  const rutasPrivadas = ["/panel", "/productos", "/crear", "/editar"];
  const mostrarNavbar = rutasPrivadas.some((ruta) =>
    location.pathname.startsWith(ruta)
  );

  return (
    <>
      {usuario && mostrarNavbar && <Navbar onLogout={onLogout} />}
      {children}
    </>
  );
}

export default function App() {
  const [usuario, setUsuario] = useState(null);

  // Restaurar usuario desde localStorage
  useEffect(() => {
    const userData = localStorage.getItem("usuario");
    if (userData) {
      setUsuario(JSON.parse(userData));
    }
  }, []);

  // Guardar usuario en localStorage al hacer login
  const handleLogin = (user) => {
    setUsuario(user);
    localStorage.setItem("usuario", JSON.stringify(user));
  };

  // Logout
  const handleLogout = () => {
    setUsuario(null);
    localStorage.removeItem("usuario");
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <h1 className="text-3xl font-bold text-center p-6 bg-green-700 text-white">
          Hortalis Viveros
        </h1>

        <Layout usuario={usuario} onLogout={handleLogout}>
          <Routes>
            {/* Rutas públicas */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/registro" element={<Registro onRegistro={handleLogin} />} />

            {/* Recuperación de contraseña */}
            <Route
              path="/password-reset/request"
              element={<PasswordResetRequest />}
            />
            <Route
              path="/password-reset/confirm"
              element={<PasswordResetConfirm />}
            />

            {/* Rutas privadas */}
            <Route
              path="/panel"
              element={
                <PrivateRoute>
                  <Dashboard usuario={usuario} />
                </PrivateRoute>
              }
            />
            <Route
              path="/productos"
              element={
                <PrivateRoute>
                  <ListaProductos />
                </PrivateRoute>
              }
            />
            <Route
              path="/crear"
              element={
                <PrivateRoute>
                  <CrearProductos />
                </PrivateRoute>
              }
            />
            <Route
              path="/editar/:id"
              element={
                <PrivateRoute>
                  <EditarProductos />
                </PrivateRoute>
              }
            />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </div>
    </Router>
  );
}
