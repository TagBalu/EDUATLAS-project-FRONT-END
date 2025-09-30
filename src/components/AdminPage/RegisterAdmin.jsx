import React, { useState } from "react";
import axios from "axios";
import "../../Style/RegisterAdmin.scss";

const RegisterAdmin = () => {
  const [newAdmin, setNewAdmin] = useState({
    username: "",
    password: "",
    email: "",
    nome: "",
    cognome: ""
  });

  const handleRegisterAdmin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:3001/utenti/admin/create", newAdmin, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      if (response.status === 201) {
        alert("Nuovo admin registrato con successo!");
        setNewAdmin({ username: "", password: "", email: "", nome: "", cognome: "" });
      }
    } catch (error) {
      console.error("Errore durante la registrazione dell'admin:", error);
    }
  };

  return (
    <div className="register-admin-container">
      <form onSubmit={handleRegisterAdmin}>
        <input type="text" placeholder="Username" value={newAdmin.username} onChange={(e) => setNewAdmin({ ...newAdmin, username: e.target.value })} required />
        <input
          type="password"
          placeholder="Password"
          value={newAdmin.password}
          onChange={(e) => setNewAdmin({ ...newAdmin, password: e.target.value })}
          required
        />
        <input type="email" placeholder="Email" value={newAdmin.email} onChange={(e) => setNewAdmin({ ...newAdmin, email: e.target.value })} required />
        <input type="text" placeholder="Nome" value={newAdmin.nome} onChange={(e) => setNewAdmin({ ...newAdmin, nome: e.target.value })} required />
        <input type="text" placeholder="Cognome" value={newAdmin.cognome} onChange={(e) => setNewAdmin({ ...newAdmin, cognome: e.target.value })} required />
        <button type="submit">Registra Admin</button>
      </form>
    </div>
  );
};

export default RegisterAdmin;
