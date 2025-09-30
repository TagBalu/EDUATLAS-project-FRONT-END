import React, { useState } from "react";
import axios from "axios";

const SearchCountry = () => {
  const [searchName, setSearchName] = useState("");
  const [foundCountry, setFoundCountry] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Funzione per cercare un paese
  const handleSearchCountry = async (e) => {
    e.preventDefault();
    if (!searchName.trim()) {
      setErrorMessage("Inserisci un nome valido.");
      return;
    }

    setErrorMessage("");
    setSuccessMessage("");
    setIsLoading(true);

    try {
      const response = await axios.get(`http://localhost:3001/paesi/nome/${searchName}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      setFoundCountry(response.data);
    } catch (error) {
      setFoundCountry(null);
      setErrorMessage(error.response?.data?.message || "Errore durante la ricerca del paese.");
    } finally {
      setIsLoading(false);
    }
  };

  // Funzione per eliminare un paese
  const handleDeleteCountry = async () => {
    if (!foundCountry) return;

    setErrorMessage("");
    setSuccessMessage("");
    setIsLoading(true);

    try {
      await axios.delete(`http://localhost:3001/paesi/delete/nome/${foundCountry.nome}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      setSuccessMessage("Paese eliminato con successo!");
      setFoundCountry(null);
      setSearchName("");
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Errore durante l'eliminazione del paese.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <h2>Cerca un paese</h2>
      <form onSubmit={handleSearchCountry} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Inserisci nome del paese"
          value={searchName}
          onChange={(e) => setSearchName(e.target.value)}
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

      {foundCountry && (
        <div style={{ marginTop: "20px", border: "1px solid #ddd", padding: "10px", borderRadius: "5px" }}>
          <h3>Dettagli del paese trovato:</h3>
          <p>
            <strong>Nome:</strong> {foundCountry.nome}
          </p>
          <button
            onClick={handleDeleteCountry}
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
            {isLoading ? "Eliminazione..." : "Elimina Paese"}
          </button>
        </div>
      )}
    </div>
  );
};

export default SearchCountry;
