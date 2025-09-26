import React, { useState } from "react";
import axios from "axios";

const AdminPage = () => {
  const [newAdmin, setNewAdmin] = useState({
    username: "",
    password: "",
    email: "",
    nome: "",
    cognome: ""
  }); // Stato per il form di registrazione
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // Funzione per gestire la registrazione di un nuovo admin
  const handleRegisterAdmin = async (e) => {
    e.preventDefault();
    setSuccessMessage("");
    setErrorMessage("");

    try {
      const response = await axios.post("http://localhost:3001/utenti/admin/create", newAdmin, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      if (response.status === 201) {
        alert("Nuovo admin registrato con successo!");
        setNewAdmin({ username: "", password: "", email: "", nome: "", cognome: "" }); // Resetta il form
      }
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Errore durante la registrazione dell'admin.");
    }
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>Admin Page</h1>
      <p>Benvenuto nella pagina di amministrazione.</p>
      <p>Qui potrai gestire tutte le informazioni e i dati relativi al sistema.</p>

      {/* Form per registrare un nuovo admin */}
      <div style={{ marginTop: "40px" }}>
        <h2>Registra un nuovo admin</h2>
        <form onSubmit={handleRegisterAdmin} style={{ maxWidth: "400px", margin: "0 auto" }}>
          <div style={{ marginBottom: "15px" }}>
            <label>
              Username:
              <input
                type="text"
                value={newAdmin.username}
                onChange={(e) => setNewAdmin({ ...newAdmin, username: e.target.value })}
                required
                style={{ marginLeft: "10px", padding: "8px", width: "100%" }}
              />
            </label>
          </div>
          <div style={{ marginBottom: "15px" }}>
            <label>
              Password:
              <input
                type="password"
                value={newAdmin.password}
                onChange={(e) => setNewAdmin({ ...newAdmin, password: e.target.value })}
                required
                style={{ marginLeft: "10px", padding: "8px", width: "100%" }}
              />
            </label>
          </div>
          <div style={{ marginBottom: "15px" }}>
            <label>
              Email:
              <input
                type="email"
                value={newAdmin.email}
                onChange={(e) => setNewAdmin({ ...newAdmin, email: e.target.value })}
                required
                style={{ marginLeft: "10px", padding: "8px", width: "100%" }}
              />
            </label>
          </div>
          <div style={{ marginBottom: "15px" }}>
            <label>
              Nome:
              <input
                type="text"
                value={newAdmin.nome}
                onChange={(e) => setNewAdmin({ ...newAdmin, nome: e.target.value })}
                required
                style={{ marginLeft: "10px", padding: "8px", width: "100%" }}
              />
            </label>
          </div>
          <div style={{ marginBottom: "15px" }}>
            <label>
              Cognome:
              <input
                type="text"
                value={newAdmin.cognome}
                onChange={(e) => setNewAdmin({ ...newAdmin, cognome: e.target.value })}
                required
                style={{ marginLeft: "10px", padding: "8px", width: "100%" }}
              />
            </label>
          </div>
          <button
            type="submit"
            style={{
              padding: "10px 20px",
              backgroundColor: "#3498db",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer"
            }}
          >
            Registra Admin
          </button>
        </form>

        {/* Messaggi di successo o errore */}
        {successMessage && <p style={{ color: "green", marginTop: "20px" }}>{successMessage}</p>}
        {errorMessage && <p style={{ color: "red", marginTop: "20px" }}>{errorMessage}</p>}
      </div>
    </div>
  );
};

export default AdminPage;
