// src/components/Registro.jsx
import React, { useState } from "react";
import axios from "axios";

export default function Registro({ onRegistroExitoso }) {
  const [form, setForm] = useState({
    email: "",
    password: "",
    nombre: "",
    apellido: "",
    nombre_vivero: "",
  });
  const [mensaje, setMensaje] = useState("");
  const [codigo, setCodigo] = useState("");
  const [mostrarConfirmacion, setMostrarConfirmacion] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegistro = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://127.0.0.1:8000/api/auth/registro-dueno/", form);
      setMensaje("✅ Usuario registrado, revisa tu correo para el código de confirmación.");
      setMostrarConfirmacion(true);
    } catch (err) {
      setMensaje(
        err.response?.data?.email ||
        err.response?.data?.nombre_vivero ||
        err.response?.data?.detail ||
        "❌ Error en el registro."
      );
    }
  };

  const handleConfirmar = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://127.0.0.1:8000/api/auth/confirmar-codigo/", {
        email: form.email,
        codigo,
      });
      setMensaje("✅ Cuenta confirmada correctamente, ya puedes iniciar sesión.");
      if (onRegistroExitoso) onRegistroExitoso();
    } catch (err) {
      setMensaje(err.response?.data?.non_field_errors || "❌ Código incorrecto.");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl">
      {!mostrarConfirmacion ? (
        <form onSubmit={handleRegistro} className="space-y-4">
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 text-center">
            Registro de Usuario
          </h2>
          <input
            name="email"
            type="email"
            placeholder="Correo"
            value={form.email}
            onChange={handleChange}
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Contraseña"
            value={form.password}
            onChange={handleChange}
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
          <input
            name="nombre"
            placeholder="Nombre"
            value={form.nombre}
            onChange={handleChange}
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
          <input
            name="apellido"
            placeholder="Apellido"
            value={form.apellido}
            onChange={handleChange}
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
          <input
            name="nombre_vivero"
            placeholder="Nombre del Vivero"
            value={form.nombre_vivero}
            onChange={handleChange}
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold py-3 rounded-lg hover:from-blue-600 hover:to-indigo-600 transition-all"
          >
            Registrar
          </button>
        </form>
      ) : (
        <form onSubmit={handleConfirmar} className="space-y-4">
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 text-center">
            Confirma tu Cuenta
          </h2>
          <input
            placeholder="Código de confirmación"
            value={codigo}
            onChange={(e) => setCodigo(e.target.value)}
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-green-400 to-green-500 text-white font-semibold py-3 rounded-lg hover:from-green-500 hover:to-green-600 transition-all"
          >
            Confirmar
          </button>
        </form>
      )}
      {mensaje && (
        <p className="mt-4 text-center text-gray-700 dark:text-gray-200 font-medium">
          {mensaje}
        </p>
      )}
    </div>
  );
}
