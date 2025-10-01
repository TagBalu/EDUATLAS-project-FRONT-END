import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminList = () => {
  const [allAdmins, setAllAdmins] = useState([]);

  useEffect(() => {
    const fetchAllAdmins = async () => {
      try {
        const response = await axios.get("http://localhost:3001/admin", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        });
        setAllAdmins(response.data);
      } catch (error) {
        console.error("Errore durante il recupero degli admin:", error);
      }
    };

    fetchAllAdmins();
  }, []);

  return (
    <div>
      <h2>Elenco degli admin</h2>
      <table>
        <thead>
          <tr>
            <th>Username</th>
            <th>Email</th>
            <th>Nome</th>
            <th>Cognome</th>
          </tr>
        </thead>
        <tbody>
          {allAdmins.map((admin) => (
            <tr key={admin.username}>
              <td>{admin.username}</td>
              <td>{admin.email}</td>
              <td>{admin.nome}</td>
              <td>{admin.cognome}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminList;
