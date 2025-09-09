// src/pages/PasswordResetConfirm.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ Importa useNavigate


export default function PasswordResetConfirm() {
  const [email, setEmail] = useState("");
  const [codigo, setCodigo] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const navigate = useNavigate(); // ✅ Inicializa navigate



  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://127.0.0.1:8000/api/password-reset/confirm/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, codigo, nueva_password: newPassword }),
      });
      if (!res.ok) throw new Error("Error al confirmar recuperación");
      setMensaje("Tu contraseña ha sido restablecida. Ahora puedes iniciar sesión.");
      setTimeout(() => navigate("/login"), 1500);
    } catch (error) {
      setMensaje(error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50">
      <div className="w-full max-w-md bg-white p-6 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold text-green-700 mb-4 text-center">
          Confirmar recuperación
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-green-400"
          />
          <input
            type="text"
            placeholder="Código recibido"
            value={codigo}
            onChange={(e) => setCodigo(e.target.value)}
            required
            className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-green-400"
          />
          <input
            type="password"
            placeholder="Nueva contraseña"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
            className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-green-400"
          />
          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 rounded-xl hover:bg-green-700 transition"
          >
            Restablecer contraseña
          </button>
        </form>
        {mensaje && <p className="mt-4 text-center text-green-600">{mensaje}</p>}
      </div>
    </div>
  );
}
