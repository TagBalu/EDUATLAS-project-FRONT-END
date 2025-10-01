import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom"; // Importa Link e useNavigate
import logo from "../assets/smallLogo.png";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Stato per gestire il login/logout

  // Controlla se l'utente è loggato al caricamento della pagina
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsLoggedIn(true);
    }
  }, []);

  // Funzione per gestire il logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    alert("Sei stato disconnesso.");
    navigate("/login");
  };

  const handleHomeClick = (e) => {
    if (location.pathname === "/") {
      e.preventDefault(); // Previene la navigazione se sei già su Home
      window.location.reload(); // Ricarica la pagina
    }
  };

  return (
    <nav className="navbar navbar-expand-lg sticky-top ">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">
          <img src={logo} alt="EduAtlas Logo" width="55" height="40" className="d-inline-block align-text-top" />
          EduAtlas
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto">
            <li className="nav-item">
              <Link className="nav-link active" aria-current="page" to="/" onClick={handleHomeClick}>
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/about">
                About
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/contact">
                Contact
              </Link>
            </li>
            {/* Mostra il pulsante Admin solo se l'utente è loggato */}
            {isLoggedIn && (
              <li className="nav-item">
                <Link className="nav-link" to="/admin">
                  AdminPage
                </Link>
              </li>
            )}
          </ul>
          <div className="d-flex align-items-center">
            <i className="bi bi-globe me-2"></i>
            <select className="form-select me-3" style={{ width: "70px" }}>
              <option value="en">EN</option>
              <option value="it">IT</option>
              <option value="es">ES</option>
            </select>
            {isLoggedIn ? (
              <button className="btn btn-danger" onClick={handleLogout}>
                Logout
              </button>
            ) : (
              <Link to="/login">
                <button className="btn btn-primary">Login</button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
