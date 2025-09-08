import React from "react";
import "../Style/NotFound.scss";

const NotFound = () => {
  return (
    <div className="not-found">
      <h1 className="not-found-title">404 - Page Not Found</h1>
      <p className="not-found-text">La pagina che stai cercando non esiste.</p>
      <a href="/" className="not-found-link">
        Torna a Homepage
      </a>
    </div>
  );
};

export default NotFound;
