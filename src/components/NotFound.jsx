import React from "react";
import "../Style/NotFound.scss";

const NotFound = () => {
  return (
    <div>
      <h1>404 - Page Not Found</h1>
      <p>La paggina che stai cercando non esiste.</p>
      <a href="/">Premi per tornare Home</a>
    </div>
  );
};

export default NotFound;
