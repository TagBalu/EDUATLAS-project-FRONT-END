import React from "react";
import logo from "../assets/smallLogo.png";
import "bootstrap/dist/css/bootstrap.min.css";
import "../Style/Navbar.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg sticky-top ">
      <div className="container-fluid">
        <a className="navbar-brand" href="/">
          <img src={logo} alt="EduAtlas Logo" width="55" height="40" className="d-inline-block align-text-top" />
          EduAtlas
        </a>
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
            {" "}
            {/* Centra le scritte */}
            <li className="nav-item">
              <a className="nav-link active" aria-current="page" href="/">
                Home
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/about">
                About
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/contact">
                Contact
              </a>
            </li>
          </ul>
          <div className="d-flex align-items-center">
            <i className="bi bi-globe me-2"></i>
            {/* Selettore lingua */}
            <select className="form-select me-3" style={{ width: "70px" }}>
              <option value="en">EN</option>
              <option value="it">IT</option>
              <option value="es">ES</option>
            </select>
            {/* Bottone login */}
            <button className="btn btn-primary">Login</button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
