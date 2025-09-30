import React, { useState } from "react";
import "../Style/LoginPage.scss";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const [username, setUsername] = useState(""); // Stato per username
  const [password, setPassword] = useState(""); // Stato per password
  const [error, setError] = useState(null); // Stato per gestire errori
  const navigate = useNavigate(); // Hook per la navigazione

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null); // Resetta eventuali errori precedenti

    try {
      const response = await fetch("http://localhost:3001/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }) // Usa username e password
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Login fallito");
      }

      const data = await response.json();
      console.log("Login riuscito:", data);

      // Salva il token nel localStorage
      if (data.token) {
        localStorage.setItem("token", data.token);
      }

      // Reindirizza alla pagina AdminPage
      navigate("/admin");
    } catch (error) {
      console.error("Errore durante il login:", error);
      setError(error.message); // Mostra l'errore all'utente
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>Login</h1>
        <form onSubmit={handleLogin}>
          <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <button type="submit">Accedi</button>
        </form>
        {error && <p className="error-message">{error}</p>}
        <a href="/register">Non hai un account? Registrati</a>
      </div>
    </div>
  );
};

export default LoginPage;
