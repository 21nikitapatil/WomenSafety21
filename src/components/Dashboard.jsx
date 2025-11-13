import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate();
    
  const sections = [
    { name: "Feed", path: "/feed" },
    { name: "Past History", path: "/history" },
    { name: "Hotspot Areas", path: "/hotspot" },
    { name: "Settings", path: "/settings" },
  ];
  
  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <div className="sidebar">
        <h2 className="dashboard-title">Dashboard</h2>
        <ul className="sidebar-menu">
          {sections.map((section, index) => (
            <li
              key={index}
              className="sidebar-item"
              onClick={() => navigate(section.path)}
            >
              {section.name}
            </li>
          ))}
        </ul>
      </div>
      
      {/* Main Content */}
      <div className="main-content">
        {sections.map((section, index) => (
          <div
            key={index}
            className="card"
            onClick={() => navigate(section.path)}
          >
            <h3 className="card-title">{section.name}</h3>
            <p className="card-description">Click to view more details.</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;