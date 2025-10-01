import React, { useState } from "react";
import axios from "axios";
import "../../Style/CreateCountry.scss";

const CreateCountry = () => {
  const [newCountry, setNewCountry] = useState({
    nome: "",
    anniScuolaObbligatoria: "",
    scalaTipo: "NUMERICO", // Scala predefinita
    durataBaseanni: "",
    creditiPerAnno: "",
    livelloEQF: "",
    votoA: "",
    votoB: "",
    votoC: "",
    votoDE: "",
    votoF: ""
  });
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showStickyAlert, setShowStickyAlert] = useState(false); // Stato per l'alert sticky

  // Funzione per aggiornare i campi del form
  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewCountry((prev) => ({ ...prev, [name]: value }));
  };

  // Funzione per creare un nuovo paese
  const handleCreateCountry = async (e) => {
    e.preventDefault();

    // Validazione di base
    if (!newCountry.nome.trim()) {
      setErrorMessage("Il nome del paese è obbligatorio.");
      return;
    }

    if (!newCountry.votoA || !newCountry.votoB || !newCountry.votoC || !newCountry.votoDE || !newCountry.votoF) {
      setErrorMessage("Tutti i campi dei voti devono essere compilati.");
      return;
    }

    setErrorMessage("");
    setSuccessMessage("");
    setIsLoading(true);

    try {
      const response = await axios.post("http://localhost:3001/paesi", newCountry, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });

      if (response.status === 201) {
        setSuccessMessage("Paese creato con successo!");
        setShowStickyAlert(true); // Mostra l'alert sticky

        // Resetta i campi del form
        setNewCountry({
          nome: "",
          anniScuolaObbligatoria: "",
          scalaTipo: "NUMERICO",
          durataBaseanni: "",
          creditiPerAnno: "",
          livelloEQF: "",
          votoA: "",
          votoB: "",
          votoC: "",
          votoDE: "",
          votoF: ""
        });

        // Mostra l'alert per 3 secondi e ricarica la pagina
        setTimeout(() => {
          setShowStickyAlert(false);
          window.location.reload(); // Ricarica la pagina
        }, 3000);
      }
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Errore durante la creazione del paese.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      {/* Alert sticky */}
      {showStickyAlert && (
        <div className="sticky-alert success-alert">
          <p>Paese creato con successo!</p>
        </div>
      )}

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
        <select name="scalaTipo" value={newCountry.scalaTipo} onChange={handleChange} style={{ padding: "8px", width: "100%", marginBottom: "10px" }}>
          <option value="NUMERICO">Numerica</option>
          <option value="LETTERE">Lettere</option>
          <option value="PERCENTUALE">Percentuale</option>
        </select>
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

        {/* Campi per i voti */}
        <input
          type="text"
          name="votoA"
          placeholder="Voto A"
          value={newCountry.votoA}
          onChange={handleChange}
          style={{ padding: "8px", width: "100%", marginBottom: "10px" }}
        />
        <input
          type="text"
          name="votoB"
          placeholder="Voto B"
          value={newCountry.votoB}
          onChange={handleChange}
          style={{ padding: "8px", width: "100%", marginBottom: "10px" }}
        />
        <input
          type="text"
          name="votoC"
          placeholder="Voto C"
          value={newCountry.votoC}
          onChange={handleChange}
          style={{ padding: "8px", width: "100%", marginBottom: "10px" }}
        />
        <input
          type="text"
          name="votoDE"
          placeholder="Voto D/E"
          value={newCountry.votoDE}
          onChange={handleChange}
          style={{ padding: "8px", width: "100%", marginBottom: "10px" }}
        />
        <input
          type="text"
          name="votoF"
          placeholder="Voto F"
          value={newCountry.votoF}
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
