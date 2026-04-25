import React from "react";
import "../styles/allcss.css";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h1>Giriraj Digital</h1>

      <p>Software & Web Devlopment Company</p>

      <ul>
        <li>Home</li>
        <li>Cards</li>
        <li>Transactions</li>
        <li>Settings</li>
      </ul>

      <button className="logout">Logout</button>
    </div>
  );
};

export default Sidebar;
