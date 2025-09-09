// src/components/ConfirmarCodigo.jsx
import React, { useState } from "react";
import { confirmarCodigo } from "../api/usuarios";
import axios from "axios";

export const confirmarCodigo = async ({ email, codigo }) => {
  return await axios.post("http://127.0.0.1:8000/api/auth/confirmar-codigo/", {
    email,
    codigo,
  });
}

export default function ConfirmarCodigo({ onConfirm }) {
  const [email, setEmail] = useState("");
  const [codigo, setCodigo] = useState("");

  const handleConfirmacion = async (e) => {
    e.preventDefault();
    try {
      await confirmarCodigo({ email, codigo });
      alert("Cuenta confirmada correctamente");
      if(onConfirm) onConfirm();
    } catch (error) {
      alert("Error: " + JSON.stringify(error.response?.data));
    }
  };

  return (
    <form onSubmit={handleConfirmacion}>
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input placeholder="Código" value={codigo} onChange={(e) => setCodigo(e.target.value)} />
      <button type="submit">Confirmar</button>
    </form>
  );
}
