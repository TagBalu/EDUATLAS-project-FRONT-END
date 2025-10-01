import React, { useState } from "react";
import axios from "axios";

const SearchAdmin = ({ fetchAllAdmins }) => {
  const [searchUsername, setSearchUsername] = useState("");
  const [foundAdmin, setFoundAdmin] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Funzione per cercare un admin
  const handleSearchAdmin = async (e) => {
    e.preventDefault();
    if (!searchUsername.trim()) {
      setErrorMessage("Inserisci un username valido.");
      return;
    }

    setErrorMessage("");
    setSuccessMessage("");
    setIsLoading(true);

    try {
      const response = await axios.get(`http://localhost:3001/admin/username/${searchUsername}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      setFoundAdmin(response.data);
    } catch (error) {
      setFoundAdmin(null);
      setErrorMessage(error.response?.data?.message || "Errore durante la ricerca dell'admin.");
    } finally {
      setIsLoading(false);
    }
  };

  // Funzione per eliminare un admin
  const handleDeleteAdmin = async () => {
    if (!foundAdmin) return;

    setErrorMessage("");
    setSuccessMessage("");
    setIsLoading(true);

    try {
      await axios.delete(`http://localhost:3001/admin/delete/username/${foundAdmin.username}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      setSuccessMessage("Admin eliminato con successo!");
      setFoundAdmin(null);
      setSearchUsername("");
      fetchAllAdmins(); // Aggiorna la lista degli admin
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Errore durante l'eliminazione dell'admin.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <h2>Cerca un admin</h2>
      <form onSubmit={handleSearchAdmin} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Inserisci username"
          value={searchUsername}
          onChange={(e) => setSearchUsername(e.target.value)}
          required
          style={{ padding: "8px", width: "100%", marginBottom: "10px" }}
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
          {isLoading ? "Caricamento..." : "Cerca"}
        </button>
      </form>

      {errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}
      {successMessage && <p style={{ color: "green" }}>{successMessage}</p>}

      {foundAdmin && (
        <div style={{ marginTop: "20px", border: "1px solid #ddd", padding: "10px", borderRadius: "5px" }}>
          <h3>Dettagli dell'admin trovato:</h3>
          <p>
            <strong>Username:</strong> {foundAdmin.username}
          </p>
          <p>
            <strong>Email:</strong> {foundAdmin.email}
          </p>
          <button
            onClick={handleDeleteAdmin}
            disabled={isLoading}
            style={{
              marginTop: "10px",
              padding: "10px 20px",
              backgroundColor: "red",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: isLoading ? "not-allowed" : "pointer"
            }}
          >
            {isLoading ? "Eliminazione..." : "Elimina Admin"}
          </button>
        </div>
      )}
    </div>
  );
};

export default SearchAdmin;
