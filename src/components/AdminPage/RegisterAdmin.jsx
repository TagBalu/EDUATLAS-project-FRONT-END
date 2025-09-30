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

  const [errorMessage, setErrorMessage] = useState(""); // Stato per il messaggio di errore
  const [successMessage, setSuccessMessage] = useState(""); // Stato per il messaggio di successo

  const handleRegisterAdmin = async (e) => {
    e.preventDefault();

    // Resetta entrambi i messaggi prima di inviare la richiesta
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const response = await axios.post("http://localhost:3001/admin/create", newAdmin, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });

      if (response.status === 201) {
        // Mostra il messaggio di successo e resetta il form
        setSuccessMessage("Nuovo admin registrato con successo!");
        setNewAdmin({ username: "", password: "", email: "", nome: "", cognome: "" });

        // Nascondi il messaggio di successo dopo 5 secondi (opzionale)
        setTimeout(() => {
          setSuccessMessage("");
        }, 5000);
      }
    } catch (error) {
      console.error("Errore durante la registrazione dell'admin:", error);

      // Mostra il messaggio di errore e resetta il messaggio di successo
      setSuccessMessage(""); // Resetta il messaggio di successo
      if (error.response && error.response.data && error.response.data.message) {
        setErrorMessage(error.response.data.message); // Messaggio di errore dal server
      } else {
        setErrorMessage("Si è verificato un errore durante la registrazione. Riprova.");
      }
    }
  };

  return (
    <div className="register-admin-container">
      {/* Alert per il messaggio di successo */}
      {successMessage && (
        <div className="alert success-alert">
          <p>{successMessage}</p>
        </div>
      )}

      {/* Alert per il messaggio di errore */}
      {errorMessage && (
        <div className="alert error-alert">
          <p>{errorMessage}</p>
        </div>
      )}

      <h2>Registra un nuovo admin</h2>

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
