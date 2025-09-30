import React, { useState } from "react";
import AdminList from "./AdminPage/AdminList";
import RegisterAdmin from "./AdminPage/RegisterAdmin";
import SearchAdmin from "./AdminPage/SearchAdmin";
import TuttiPaesi from "./AdminPage/TuttiPaesi";
import CreateCountry from "./AdminPage/CreateCountry";
import "../Style/AdminPage.scss";

const AdminPage = () => {
  // Stato per gestire il componente attivo
  const [activeComponent, setActiveComponent] = useState("list");

  // Funzione per rendere il componente attivo
  const renderComponent = () => {
    switch (activeComponent) {
      case "list":
        return <AdminList />;
      case "register":
        return <RegisterAdmin />;
      case "searchAdmin":
        return <SearchAdmin />;
      case "tuttiPaesi":
        return <TuttiPaesi />;
      case "createCountry":
        return <CreateCountry />;
      default:
        return <AdminList />;
    }
  };

  return (
    <div className="admin-page-container">
      <div className="admin-dashboard">
        {/* Sidebar di navigazione */}
        <aside className="admin-sidebar">
          <nav>
            <ul>
              <li>
                <button onClick={() => setActiveComponent("list")}>Elenco Admin</button>
              </li>
              <li>
                <button onClick={() => setActiveComponent("register")}>Registra Admin</button>
              </li>
              <li>
                <button onClick={() => setActiveComponent("searchAdmin")}>Cerca Admin</button>
              </li>
              <li>
                <button onClick={() => setActiveComponent("tuttiPaesi")}>Tutti Paesi</button>
              </li>
              <li>
                <button onClick={() => setActiveComponent("createCountry")}>Crea Paese</button>
              </li>
            </ul>
          </nav>
        </aside>

        {/* Sezione principale */}
        <main className="admin-main">{renderComponent()}</main>
      </div>
    </div>
  );
};

export default AdminPage;
