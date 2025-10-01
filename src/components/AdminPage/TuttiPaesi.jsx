import React, { useState, useEffect } from "react";
import axios from "axios";
import "../../Style/TuttiPaesi.scss";

const TuttiPaesi = () => {
  const [countries, setCountries] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const fetchCountries = async () => {
    setIsLoading(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const response = await axios.get("http://localhost:3001/paesi", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });

      console.log("Dati ricevuti:", response.data);
      setCountries(response.data);
    } catch (error) {
      console.error("Errore durante il caricamento:", error);
      setErrorMessage(error.response?.data?.message || "Errore durante il caricamento dei paesi.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteCountry = async (countryId, countryName) => {
    if (!countryId) {
      setErrorMessage(`Impossibile eliminare il paese "${countryName}" perché l'ID non è valido.`);
      return;
    }

    const confirmDelete = window.confirm(`Sei sicuro di voler eliminare il paese "${countryName}"?`);
    if (!confirmDelete) return;

    setErrorMessage("");
    setSuccessMessage("");
    setIsLoading(true);

    try {
      console.log(`Invio richiesta DELETE per ID: ${countryId}`);
      await axios.delete(`http://localhost:3001/paesi/${countryId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      setSuccessMessage(`Paese "${countryName}" eliminato con successo!`);
      setCountries(countries.filter((country) => country.id !== countryId));
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Errore durante l'eliminazione del paese.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCountries();
  }, []);

  return (
    <div className="tutti-paesi-container">
      {isLoading && <p className="message">Caricamento in corso...</p>}
      {errorMessage && <p className="message error">{errorMessage}</p>}
      {successMessage && <p className="message success">{successMessage}</p>}

      {countries.length > 0 ? (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Nome</th>
                <th>Anni Scuola Obbligatoria</th>
                <th>Durata Base (anni)</th>
                <th>Crediti per Anno</th>
                <th>Livello EQF</th>
                <th>Voto A</th>
                <th>Voto B</th>
                <th>Voto C</th>
                <th>Voto D/E</th>
                <th>Voto F</th>
                <th>Azioni</th>
              </tr>
            </thead>
            <tbody>
              {countries.map((country, index) => (
                <tr key={country.id || index}>
                  <td>{country.nome}</td>
                  <td>{country.anniScuolaObbligatoria}</td>
                  <td>{country.durataBaseanni}</td>
                  <td>{country.creditiPerAnno}</td>
                  <td>{country.livelloEQF}</td>
                  <td>{country.votoA}</td>
                  <td>{country.votoB}</td>
                  <td>{country.votoC}</td>
                  <td>{country.votoDE}</td>
                  <td>{country.votoF}</td>
                  <td>
                    <button onClick={() => handleDeleteCountry(country.id, country.nome)}>Elimina</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        !isLoading && <p className="no-countries">Nessun paese trovato.</p>
      )}
    </div>
  );
};

export default TuttiPaesi;
