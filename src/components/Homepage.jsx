import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import "../Style/Homepage.scss";
import pexelsImage from "../assets/bridge.jpg";

const Home = () => {
  const [paesi, setPaesi] = useState([]);
  const [error, setError] = useState(null);
  const [paese1, setPaese1] = useState(null);
  const [paese2, setPaese2] = useState(null);
  const [searchTerm, setSearchTerm] = useState(""); // Stato per la ricerca
  const [selectedPaese, setSelectedPaese] = useState(null); // Stato per il paese selezionato
  const [popularComparisons, setPopularComparisons] = useState([]); // Stato per i confronti popolari

  // Funzione per recuperare i dati dei paesi dal database
  const fetchPaesi = useCallback(async () => {
    try {
      const response = await axios.get("http://localhost:3001/paesi", {
        headers: {
          Accept: "application/json"
        }
      });
      setPaesi(response.data);

      // Genera confronti popolari dopo aver ricevuto i dati
      generatePopularComparisons(response.data);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  useEffect(() => {
    fetchPaesi();
  }, [fetchPaesi]);

  // Funzione per generare confronti popolari
  const generatePopularComparisons = (paesi) => {
    if (paesi.length < 2) return; // Assicurati che ci siano almeno 2 paesi

    const comparisons = [];
    const shuffledPaesi = [...paesi].sort(() => 0.5 - Math.random()); // Mescola i paesi casualmente

    for (let i = 0; i < Math.min(3, shuffledPaesi.length - 1); i++) {
      comparisons.push({
        paese1: shuffledPaesi[i].nome,
        paese2: shuffledPaesi[i + 1].nome
      });
    }

    setPopularComparisons(comparisons);
  };

  // Trova i dettagli dei paesi selezionati
  const paeseDettagli1 = paesi.find((paese) => paese.nome === paese1);
  const paeseDettagli2 = paesi.find((paese) => paese.nome === paese2);

  // Calcolo delle statistiche globali
  const totalPaesi = paesi.length;
  const avgAnniScuola = totalPaesi ? (paesi.reduce((sum, paese) => sum + (paese.anniScuolaObbligatoria || 0), 0) / totalPaesi).toFixed(1) : 0;
  const avgLivelloEQF = totalPaesi ? (paesi.reduce((sum, paese) => sum + (parseInt(paese.livelloEQF) || 0), 0) / totalPaesi).toFixed(1) : 0;

  return (
    <div className="homepage">
      {/* Header con immagine e titolo */}
      <div className="header">
        <img src={pexelsImage} alt="EduAtlas" className="header-image" />
        <h1 className="header-text">Welcome to EduAtlas the bridge that connect universities</h1>
      </div>

      {/* Messaggio di errore */}
      {error && <p className="error-message">Errore: {error}</p>}

      {/* Contenitore per ricerca e statistiche globali */}
      <div className="search-and-stats">
        {/* Sezione di ricerca */}
        <div className="search-section">
          <h2>Ricerca un paese</h2>
          <input type="text" placeholder="Inserisci il nome del paese..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
          <div className="search-results">
            {searchTerm.trim() &&
              paesi
                .filter((paese) => paese.nome.toLowerCase().includes(searchTerm.toLowerCase()))
                .map((paese) => (
                  <p
                    key={paese.nome}
                    onClick={() => {
                      setSelectedPaese(paese); // Imposta il paese selezionato
                      setSearchTerm(""); // Svuota il campo di ricerca
                    }}
                    style={{ cursor: "pointer", color: "#3498db" }}
                  >
                    {paese.nome}
                  </p>
                ))}
          </div>

          {/* Dettagli del paese selezionato */}
          {selectedPaese && (
            <div className="selected-paese-details">
              <h3>Dettagli di {selectedPaese.nome}</h3>
              <ul>
                <li>Anni di scuola obbligatoria: {selectedPaese.anniScuolaObbligatoria || "N/A"}</li>
                <li>Scala tipo: {selectedPaese.scalaTipo || "N/A"}</li>
                <li>Durata base (anni): {selectedPaese.durataBaseanni || "N/A"}</li>
                <li>Crediti per anno: {selectedPaese.creditiPerAnno || "N/A"}</li>
                <li>Livello EQF: {selectedPaese.livelloEQF || "N/A"}</li>
              </ul>
            </div>
          )}
        </div>

        {/* Divisore verticale */}
        <div className="divider"></div>

        {/* Sezione di statistiche globali */}
        <div className="global-stats">
          <h2>Statistiche Globali</h2>
          <ul>
            <li>Numero totale di paesi: {totalPaesi}</li>
            <li>Media anni di scuola obbligatoria: {avgAnniScuola}</li>
            <li>Media livello EQF: {avgLivelloEQF}</li>
          </ul>
        </div>
      </div>

      {/* Sezione di selezione dei paesi */}
      <h2 className="country-selection-title">Scegli quale paese vorresti confrontare</h2>
      <div className="country-selection">
        <label>
          Seleziona il primo paese:
          <select value={paese1 || ""} onChange={(e) => setPaese1(e.target.value)}>
            <option value="">-- Seleziona un paese --</option>
            {paesi.map((paese) => (
              <option key={paese.nome} value={paese.nome}>
                {paese.nome}
              </option>
            ))}
          </select>
        </label>
        <label>
          Seleziona il secondo paese:
          <select value={paese2 || ""} onChange={(e) => setPaese2(e.target.value)}>
            <option value="">-- Seleziona un paese --</option>
            {paesi.map((paese) => (
              <option key={paese.nome} value={paese.nome}>
                {paese.nome}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Tabella di confronto */}
      {paese1 && paese2 && (
        <table>
          <thead>
            <tr>
              <th>Caratteristica</th>
              <th>{paese1}</th>
              <th>{paese2}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Nome</td>
              <td>{paeseDettagli1?.nome || "N/A"}</td>
              <td>{paeseDettagli2?.nome || "N/A"}</td>
            </tr>
            <tr>
              <td>Anni di scuola obbligatoria</td>
              <td>{paeseDettagli1?.anniScuolaObbligatoria || "N/A"}</td>
              <td>{paeseDettagli2?.anniScuolaObbligatoria || "N/A"}</td>
            </tr>
            <tr>
              <td>Scala tipo</td>
              <td>{paeseDettagli1?.scalaTipo || "N/A"}</td>
              <td>{paeseDettagli2?.scalaTipo || "N/A"}</td>
            </tr>
            <tr>
              <td>Durata base (anni)</td>
              <td>{paeseDettagli1?.durataBaseanni || "N/A"}</td>
              <td>{paeseDettagli2?.durataBaseanni || "N/A"}</td>
            </tr>
            <tr>
              <td>Crediti per anno</td>
              <td>{paeseDettagli1?.creditiPerAnno || "N/A"}</td>
              <td>{paeseDettagli2?.creditiPerAnno || "N/A"}</td>
            </tr>
            <tr>
              <td>Livello EQF</td>
              <td>{paeseDettagli1?.livelloEQF || "N/A"}</td>
              <td>{paeseDettagli2?.livelloEQF || "N/A"}</td>
            </tr>
          </tbody>
        </table>
      )}

      {/* Sezione di confronti popolari */}
      <div className="popular-comparisons">
        <h2>Confronti popolari</h2>
        <ul>
          {popularComparisons.map((comparison, index) => (
            <li key={index}>
              {comparison.paese1} vs {comparison.paese2}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Home;
