import React, { useState } from "react";
import axios from "axios";

const CreateCountry = () => {
  const [newCountry, setNewCountry] = useState({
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
  });
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Funzione per creare un nuovo paese
  const handleCreateCountry = async (e) => {
    e.preventDefault();

    // Validazione di base
    if (!newCountry.nome.trim()) {
      setErrorMessage("Il nome del paese è obbligatorio.");
      return;
    }

    setErrorMessage("");
    setSuccessMessage("");
    setIsLoading(true);

    try {
      const response = await axios.post("http://localhost:3001/paesi/create", newCountry, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      if (response.status === 201) {
        setSuccessMessage("Paese creato con successo!");
        setNewCountry({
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
        });
      }
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Errore durante la creazione del paese.");
    } finally {
      setIsLoading(false);
    }
  };

  // Funzione per aggiornare i campi del form
  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewCountry((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div>
      <h2>Crea un nuovo paese</h2>
      <form onSubmit={handleCreateCountry} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          name="nome"
          placeholder="Nome del paese"
          value={newCountry.nome}
          onChange={handleChange}
          required
          style={{ padding: "8px", width: "100%", marginBottom: "10px" }}
        />
        <input
          type="number"
          name="anniScuolaObbligatoria"
          placeholder="Anni di scuola obbligatoria"
          value={newCountry.anniScuolaObbligatoria}
          onChange={handleChange}
          style={{ padding: "8px", width: "100%", marginBottom: "10px" }}
        />
        <input
          type="text"
          name="votoA"
          placeholder="Voto A (es. 90-100)"
          value={newCountry.votoA}
          onChange={handleChange}
          style={{ padding: "8px", width: "100%", marginBottom: "10px" }}
        />
        <input
          type="text"
          name="votoB"
          placeholder="Voto B (es. 80-89)"
          value={newCountry.votoB}
          onChange={handleChange}
          style={{ padding: "8px", width: "100%", marginBottom: "10px" }}
        />
        <input
          type="text"
          name="votoC"
          placeholder="Voto C (es. 70-79)"
          value={newCountry.votoC}
          onChange={handleChange}
          style={{ padding: "8px", width: "100%", marginBottom: "10px" }}
        />
        <input
          type="text"
          name="votoDE"
          placeholder="Voto D/E (es. 60-69)"
          value={newCountry.votoDE}
          onChange={handleChange}
          style={{ padding: "8px", width: "100%", marginBottom: "10px" }}
        />
        <input
          type="text"
          name="votoF"
          placeholder="Voto F (es. 0-59)"
          value={newCountry.votoF}
          onChange={handleChange}
          style={{ padding: "8px", width: "100%", marginBottom: "10px" }}
        />
        <input
          type="text"
          name="scalaTipo"
          placeholder="Tipo di scala (es. NUMERICA)"
          value={newCountry.scalaTipo}
          onChange={handleChange}
          style={{ padding: "8px", width: "100%", marginBottom: "10px" }}
        />
        <input
          type="number"
          name="durataBaseanni"
          placeholder="Durata base (anni)"
          value={newCountry.durataBaseanni}
          onChange={handleChange}
          style={{ padding: "8px", width: "100%", marginBottom: "10px" }}
        />
        <input
          type="number"
          name="creditiPerAnno"
          placeholder="Crediti per anno"
          value={newCountry.creditiPerAnno}
          onChange={handleChange}
          style={{ padding: "8px", width: "100%", marginBottom: "10px" }}
        />
        <input
          type="text"
          name="livelloEQF"
          placeholder="Livello EQF (es. 6)"
          value={newCountry.livelloEQF}
          onChange={handleChange}
          style={{ padding: "8px", width: "100%", marginBottom: "10px" }}
        />
        <button
          type="submit"
          style={{
            padding: "10px 20px",
            backgroundColor: "#2ecc71",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          {isLoading ? "Creazione..." : "Crea Paese"}
        </button>
      </form>

      {errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}
      {successMessage && <p style={{ color: "green" }}>{successMessage}</p>}
    </div>
  );
};

export default CreateCountry;
