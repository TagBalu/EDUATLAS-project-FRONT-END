import React from "react";
import { Link } from "react-router-dom";
import "../Style/NotFound.scss";

const NotFound = () => {
  return (
    <div className="not-found">
      <h1 className="not-found-title">404 - Page Not Found</h1>
      <p className="not-found-text">La pagina che stai cercando non esiste.</p>
      <Link to="/" className="not-found-link">
        Torna a Homepage
      </Link>
    </div>
  );
};

export default NotFound;
