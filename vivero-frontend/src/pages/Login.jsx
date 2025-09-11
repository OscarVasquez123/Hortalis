// src/pages/Login.jsx
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const navigate = useNavigate(); // 👈 aquí

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://127.0.0.1:8000/api/auth/login/", { 
        email, 
        password 
      });

      // guardar tokens
      localStorage.setItem("accessToken", res.data.access);
      localStorage.setItem("refreshToken", res.data.refresh);

      setMensaje("¡Inicio de sesión exitoso!");

      if (onLogin) onLogin(res.data);

      // 👇 Redirigir al panel (ajusta la ruta a la que quieras)
      setTimeout(() => {
        navigate("/panel");
      }, 1000);

    } catch (err) {
      setMensaje(err.response?.data?.detail || "Error al iniciar sesión");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 via-white to-green-50">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8 border border-green-200">
        <h2 className="text-2xl font-bold text-center text-green-700 mb-6">
          Iniciar sesión
        </h2>

        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 border-green-300"
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 border-green-300"
          />
          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-xl transition-all duration-200 shadow-md"
          >
            Ingresar
          </button>
        </form>

        {mensaje && (
          <p
            className={`mt-4 text-center font-medium ${
              mensaje.includes("exitoso")
                ? "text-green-600"
                : "text-red-500"
            }`}
          >
            {mensaje}
          </p>
        )}

        <p className="mt-4 text-center">
          <a href="/password-reset/request" className="text-green-600 hover:underline">
            ¿Olvidaste tu contraseña?
          </a>
        </p>
      </div>
    </div>
  );
}
