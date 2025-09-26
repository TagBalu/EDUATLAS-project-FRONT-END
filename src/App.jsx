import React from "react";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import Navbar from "./components/Navbar";
import Homepage from "./components/Homepage";
import Footer from "./components/Footer";
import User from "./components/User";
import NotFound from "./components/NotFound";
import LoginPage from "./components/LoginPage";
import AdminPage from "./components/AdminPage";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./Style/Footer.scss";
import "./Style/Navbar.scss";
import "./Style/index.scss";
import "./Style/NotFound.scss";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/user" element={<User />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
