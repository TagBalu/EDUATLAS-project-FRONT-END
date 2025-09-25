import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Importa useNavigate

const LoginPage = () => {
  const [username, setUsername] = useState(""); // Cambiato da email a username
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null); // Stato per gestire errori
  const navigate = useNavigate(); // Inizializza useNavigate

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
        throw new Error(errorData.message || "Login failed");
      }

      const data = await response.json();
      console.log("Login successful:", data);

      // Salva il token nel localStorage
      if (data.token) {
        localStorage.setItem("token", data.token);
        console.log("Token salvato nel localStorage:", data.token);
      }

      // Reindirizza alla pagina AdminPage
      navigate("/admin");
    } catch (error) {
      console.error("Error during login:", error);
      setError(error.message); // Mostra l'errore all'utente
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "0 auto", padding: "20px" }}>
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <div style={{ marginBottom: "10px" }}>
          <label htmlFor="username">Username:</label> {/* Cambiato da Email a Username */}
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)} // Cambiato da setEmail a setUsername
            required
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          />
        </div>
        <div style={{ marginBottom: "10px" }}>
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          />
        </div>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button type="submit" style={{ padding: "10px 20px", cursor: "pointer" }}>
          Login
        </button>
      </form>
    </div>
  );
};

export default LoginPage;
