import React from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "../styles/allcss.css";
import MainWindow from "../components/MainWindow";

const Dashboard = () => {
  return (
    <div className="dashboard">
      <Sidebar></Sidebar>
      <div className="rightsec">
        <Navbar></Navbar>
        <MainWindow></MainWindow>
      </div>
    </div>
  );
};

export default Dashboard;
