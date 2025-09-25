import React, { useState, useEffect, useCallback } from "react";
import axios from "axios"; // Importa Axios

const Home = () => {
  const [paesi, setPaesi] = useState([]); // Stato per memorizzare i dati dei paesi
  const [error, setError] = useState(null); // Stato per gestire eventuali errori
  const [paese1, setPaese1] = useState(null); // Primo paese selezionato
  const [paese2, setPaese2] = useState(null); // Secondo paese selezionato

  // Usa useCallback per memorizzare la funzione fetchPaesi
  const fetchPaesi = useCallback(async () => {
    try {
      const response = await axios.get("http://localhost:3001/paesi", {
        headers: {
          Accept: "application/json" // Specifica che accetti solo JSON
        }
      });
      console.log("Dati ricevuti:", response.data);
      setPaesi(response.data); // Aggiorna lo stato con i dati ricevuti
    } catch (err) {
      console.error("Errore:", err.message);
      setError(err.message); // Gestisce eventuali errori
    }
  }, []); // L'array vuoto assicura che la funzione non venga ricreata

  // Effettua la chiamata API al caricamento del componente
  useEffect(() => {
    fetchPaesi();
  }, [fetchPaesi]); // Dipendenza su fetchPaesi

  // Trova i dettagli dei paesi selezionati
  const paeseDettagli1 = paesi.find((paese) => paese.nome === paese1);
  const paeseDettagli2 = paesi.find((paese) => paese.nome === paese2);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Welcome to EduAtlas</h1>
      {error && <p style={{ color: "red" }}>Errore: {error}</p>} {/* Mostra eventuali errori */}
      {/* Selezione dei paesi */}
      <div style={{ marginBottom: "20px" }}>
        <label>
          Seleziona il primo paese:
          <select value={paese1 || ""} onChange={(e) => setPaese1(e.target.value)} style={{ marginLeft: "10px", marginRight: "20px" }}>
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
          <select value={paese2 || ""} onChange={(e) => setPaese2(e.target.value)} style={{ marginLeft: "10px" }}>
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
        <table border="1" style={{ width: "100%", textAlign: "left", marginTop: "20px" }}>
          <thead>
            <tr>
              <th>Caratteristica</th>
              <th>{paese1}</th>
              <th>{paese2}</th>
            </tr>
          </thead>
          <tbody>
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
    </div>
  );
};

export default Home;
