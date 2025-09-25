import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import "../Style/Homepage.scss";
import pexelsImage from "../assets/bridge.jpg";

const Home = () => {
  const [paesi, setPaesi] = useState([]);
  const [error, setError] = useState(null);
  const [paese1, setPaese1] = useState(null);
  const [paese2, setPaese2] = useState(null);

  const fetchPaesi = useCallback(async () => {
    try {
      const response = await axios.get("http://localhost:3001/paesi", {
        headers: {
          Accept: "application/json"
        }
      });
      setPaesi(response.data);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  useEffect(() => {
    fetchPaesi();
  }, [fetchPaesi]);

  const paeseDettagli1 = paesi.find((paese) => paese.nome === paese1);
  const paeseDettagli2 = paesi.find((paese) => paese.nome === paese2);

  return (
    <div className="homepage">
      <div className="header">
        <img src={pexelsImage} alt="EduAtlas" className="header-image" />
        <h1 className="header-text">Welcome to EduAtlas the bridge that connect universities</h1>
      </div>
      {error && <p className="error-message">Errore: {error}</p>}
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
    </div>
  );
};

export default Home;
