import React, { useState, useEffect } from "react";
import axios from "axios";
import "../Style/AdminPage.scss";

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

  const [searchUsername, setSearchUsername] = useState("");
  const [foundAdmin, setFoundAdmin] = useState(null);
  const [allAdmins, setAllAdmins] = useState([]); // Stato per memorizzare tutti gli admin

  const [searchPaese, setSearchPaese] = useState(""); // Stato per la ricerca del paese
  const [foundPaese, setFoundPaese] = useState(null); // Stato per il paese trovato
  const [newPaese, setNewPaese] = useState({
    nome: "",
    anniScuolaObbligatoria: "",
    votoA: "",
    votoB: "",
    votoC: "",
    votoDE: "",
    votoF: "",
    scalaTipo: "",
    durataBaseanni: "",
    creditiPerAnno: "",
    livelloEQF: ""
  }); // Stato per la creazione di un nuovo paese

  // Funzione per ottenere tutti gli admin
  const fetchAllAdmins = async () => {
    try {
      const response = await axios.get("http://localhost:3001/admin", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      setAllAdmins(response.data); // Imposta l'elenco degli admin
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Errore durante il recupero degli admin.");
    }
  };

  useEffect(() => {
    fetchAllAdmins(); // Recupera tutti gli admin al caricamento della pagina
  }, []);

  // Funzione per registrare un nuovo admin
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
        fetchAllAdmins(); // Aggiorna la lista degli admin
      }
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Errore durante la registrazione dell'admin.");
    }
  };

  // Funzione per cercare un admin tramite username
  const handleSearchAdmin = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const response = await axios.get(`http://localhost:3001/admin/username/${searchUsername}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      setFoundAdmin(response.data); // Imposta l'admin trovato
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Errore durante la ricerca dell'admin.");
    }
  };

  // Funzione per eliminare un admin tramite username
  const handleDeleteAdmin = async () => {
    if (!foundAdmin) {
      setErrorMessage("Nessun admin selezionato per l'eliminazione.");
      return;
    }

    try {
      await axios.delete(`http://localhost:3001/admin/delete/username/${foundAdmin.username}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      setSuccessMessage("Admin eliminato con successo!");
      setFoundAdmin(null); // Resetta l'admin trovato
      setSearchUsername(""); // Resetta il campo di ricerca
      fetchAllAdmins(); // Aggiorna la lista degli admin
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Errore durante l'eliminazione dell'admin.");
    }
  };

  // Funzione per cercare un paese tramite nome
  const handleSearchPaese = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const response = await axios.get(`http://localhost:3001/paesi/nome/${searchPaese}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      setFoundPaese(response.data); // Imposta il paese trovato
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Errore durante la ricerca del paese.");
    }
  };

  // Funzione per eliminare un paese tramite nome
  const handleDeletePaese = async () => {
    if (!foundPaese) {
      setErrorMessage("Nessun paese selezionato per l'eliminazione.");
      return;
    }

    try {
      await axios.delete(`http://localhost:3001/paesi/delete/nome/${foundPaese.nome}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      setSuccessMessage("Paese eliminato con successo!");
      setFoundPaese(null); // Resetta il paese trovato
      setSearchPaese(""); // Resetta il campo di ricerca
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Errore durante l'eliminazione del paese.");
    }
  };

  // Funzione per creare un nuovo paese
  const handleCreatePaese = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const response = await axios.post("http://localhost:3001/paesi/create", newPaese, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      if (response.status === 201) {
        setSuccessMessage("Nuovo paese creato con successo!");
        setNewPaese({
          nome: "",
          anniScuolaObbligatoria: "",
          votoA: "",
          votoB: "",
          votoC: "",
          votoDE: "",
          votoF: "",
          scalaTipo: "",
          durataBaseanni: "",
          creditiPerAnno: "",
          livelloEQF: ""
        }); // Resetta il form
      }
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Errore durante la creazione del paese.");
    }
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>Admin Page</h1>
      <p>Benvenuto nella pagina di amministrazione.</p>

      {/* Tabella con tutti gli admin */}
      <div style={{ marginTop: "20px" }}>
        <h2>Elenco degli admin</h2>
        <table
          style={{
            margin: "0 auto",
            borderCollapse: "collapse",
            width: "80%",
            border: "1px solid #ddd"
          }}
        >
          <thead>
            <tr style={{ backgroundColor: "#f2f2f2" }}>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Username</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Email</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Nome</th>
              <th style={{ padding: "10px", border: "1px solid #ddd" }}>Cognome</th>
            </tr>
          </thead>
          <tbody>
            {allAdmins.map((admin) => (
              <tr key={admin.username}>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>{admin.username}</td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>{admin.email}</td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>{admin.nome}</td>
                <td style={{ padding: "10px", border: "1px solid #ddd" }}>{admin.cognome}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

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
      </div>

      {/* Sezione di ricerca e eliminazione admin */}
      <div style={{ marginTop: "40px" }}>
        <h2>Cerca un admin</h2>
        <form onSubmit={handleSearchAdmin} style={{ maxWidth: "400px", margin: "0 auto" }}>
          <input
            type="text"
            placeholder="Inserisci username"
            value={searchUsername}
            onChange={(e) => setSearchUsername(e.target.value)}
            required
            style={{ padding: "8px", width: "100%", marginBottom: "15px" }}
          />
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
            Cerca
          </button>
        </form>

        {/* Risultati della ricerca */}
        {foundAdmin && (
          <div style={{ marginTop: "20px" }}>
            <h3>Dettagli dell'admin trovato:</h3>
            <p>Username: {foundAdmin.username}</p>
            <p>Email: {foundAdmin.email}</p>
            <p>Nome: {foundAdmin.nome}</p>
            <p>Cognome: {foundAdmin.cognome}</p>
            <button
              onClick={handleDeleteAdmin}
              style={{
                marginTop: "10px",
                padding: "10px 20px",
                backgroundColor: "red",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer"
              }}
            >
              Elimina Admin
            </button>
          </div>
        )}
      </div>

      {/* Sezione per cercare e eliminare paesi */}
      <div style={{ marginTop: "40px" }}>
        <h2>Cerca un paese</h2>
        <form onSubmit={handleSearchPaese} style={{ maxWidth: "400px", margin: "0 auto" }}>
          <input
            type="text"
            placeholder="Inserisci il nome del paese"
            value={searchPaese}
            onChange={(e) => setSearchPaese(e.target.value)}
            required
            style={{ padding: "8px", width: "100%", marginBottom: "15px" }}
          />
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
            Cerca
          </button>
        </form>

        {/* Risultati della ricerca */}
        {foundPaese && (
          <div style={{ marginTop: "20px" }}>
            <h3>Dettagli del paese trovato:</h3>
            <p>Nome: {foundPaese.nome}</p>
            <p>Dettagli: {foundPaese.dettagli}</p>
            <button
              onClick={handleDeletePaese}
              style={{
                marginTop: "10px",
                padding: "10px 20px",
                backgroundColor: "red",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer"
              }}
            >
              Elimina Paese
            </button>
          </div>
        )}
      </div>

      {/* Form per creare un nuovo paese */}
      <div style={{ marginTop: "40px" }}>
        <h2>Crea un nuovo paese</h2>
        <form onSubmit={handleCreatePaese} style={{ maxWidth: "400px", margin: "0 auto" }}>
          <div style={{ marginBottom: "15px" }}>
            <label>
              Nome:
              <input
                type="text"
                value={newPaese.nome}
                onChange={(e) => setNewPaese({ ...newPaese, nome: e.target.value })}
                required
                style={{ marginLeft: "10px", padding: "8px", width: "100%" }}
              />
            </label>
          </div>
          <div style={{ marginBottom: "15px" }}>
            <label>
              Anni Scuola Obbligatoria:
              <input
                type="number"
                value={newPaese.anniScuolaObbligatoria}
                onChange={(e) => setNewPaese({ ...newPaese, anniScuolaObbligatoria: e.target.value })}
                required
                style={{ marginLeft: "10px", padding: "8px", width: "100%" }}
              />
            </label>
          </div>
          <div style={{ marginBottom: "15px" }}>
            <label>
              Voto A:
              <input
                type="text"
                value={newPaese.votoA}
                onChange={(e) => setNewPaese({ ...newPaese, votoA: e.target.value })}
                required
                style={{ marginLeft: "10px", padding: "8px", width: "100%" }}
              />
            </label>
          </div>
          <div style={{ marginBottom: "15px" }}>
            <label>
              Voto B:
              <input
                type="text"
                value={newPaese.votoB}
                onChange={(e) => setNewPaese({ ...newPaese, votoB: e.target.value })}
                required
                style={{ marginLeft: "10px", padding: "8px", width: "100%" }}
              />
            </label>
          </div>
          <div style={{ marginBottom: "15px" }}>
            <label>
              Voto C:
              <input
                type="text"
                value={newPaese.votoC}
                onChange={(e) => setNewPaese({ ...newPaese, votoC: e.target.value })}
                required
                style={{ marginLeft: "10px", padding: "8px", width: "100%" }}
              />
            </label>
          </div>
          <div style={{ marginBottom: "15px" }}>
            <label>
              Voto DE:
              <input
                type="text"
                value={newPaese.votoDE}
                onChange={(e) => setNewPaese({ ...newPaese, votoDE: e.target.value })}
                required
                style={{ marginLeft: "10px", padding: "8px", width: "100%" }}
              />
            </label>
          </div>
          <div style={{ marginBottom: "15px" }}>
            <label>
              Voto F:
              <input
                type="text"
                value={newPaese.votoF}
                onChange={(e) => setNewPaese({ ...newPaese, votoF: e.target.value })}
                required
                style={{ marginLeft: "10px", padding: "8px", width: "100%" }}
              />
            </label>
          </div>
          <div style={{ marginBottom: "15px" }}>
            <label>
              Scala Tipo:
              <input
                type="text"
                value={newPaese.scalaTipo}
                onChange={(e) => setNewPaese({ ...newPaese, scalaTipo: e.target.value })}
                required
                style={{ marginLeft: "10px", padding: "8px", width: "100%" }}
              />
            </label>
          </div>
          <div style={{ marginBottom: "15px" }}>
            <label>
              Durata Base Anni:
              <input
                type="number"
                value={newPaese.durataBaseanni}
                onChange={(e) => setNewPaese({ ...newPaese, durataBaseanni: e.target.value })}
                required
                style={{ marginLeft: "10px", padding: "8px", width: "100%" }}
              />
            </label>
          </div>
          <div style={{ marginBottom: "15px" }}>
            <label>
              Crediti Per Anno:
              <input
                type="number"
                value={newPaese.creditiPerAnno}
                onChange={(e) => setNewPaese({ ...newPaese, creditiPerAnno: e.target.value })}
                required
                style={{ marginLeft: "10px", padding: "8px", width: "100%" }}
              />
            </label>
          </div>
          <div style={{ marginBottom: "15px" }}>
            <label>
              Livello EQF:
              <input
                type="text"
                value={newPaese.livelloEQF}
                onChange={(e) => setNewPaese({ ...newPaese, livelloEQF: e.target.value })}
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
            Crea Paese
          </button>
        </form>
      </div>

      {/* Messaggi di successo o errore */}
      {successMessage && <p style={{ color: "green", marginTop: "20px" }}>{successMessage}</p>}
      {errorMessage && <p style={{ color: "red", marginTop: "20px" }}>{errorMessage}</p>}
    </div>
  );
};

export default AdminPage;
