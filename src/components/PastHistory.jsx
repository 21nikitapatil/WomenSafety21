import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";
import "../styles/PastHistory.css"; // Assuming you'll save the CSS in this file

const PastHistory = () => {
  // Sample data for the Bar and Pie charts
  const barData = [
    { name: "January", value: 400 },
    { name: "February", value: 300 },
    { name: "March", value: 200 },
    { name: "April", value: 278 },
    { name: "May", value: 189 },
  ];

  const pieData = [
    { name: "Low Risk", value: 400 },
    { name: "Medium Risk", value: 300 },
    { name: "High Risk", value: 300 },
  ];

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28"];

  // Sample Ratio data
  const ratio = {
    total: 1000,
    lowRisk: 400,
    mediumRisk: 300,
    highRisk: 300,
  };

  return (
    <div className="history-container">
      <h2 className="page-title">Past History</h2>

      {/* Bar Chart */}
      <div className="chart-section">
        <h3 className="section-title">Incident History by Month</h3>
        <div className="chart-container">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="#1a73e8" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Pie Chart */}
      <div className="chart-section">
        <h3 className="section-title">Risk Levels Distribution</h3>
        <div className="chart-container">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Tooltip />
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                outerRadius={100}
                fill="#8884d8"
                label
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Ratio */}
      <div className="chart-section">
        <h3 className="section-title">Incident Ratio</h3>
        <div className="ratio-card">
          <p className="total-label">Total Incidents: {ratio.total}</p>
          
          <div className="ratio-item">
            <span className="ratio-label">Low Risk:</span>
            <div className="ratio-bar-container">
              <div 
                className="ratio-bar risk-low" 
                style={{ width: `${(ratio.lowRisk / ratio.total) * 100}%` }}
              ></div>
            </div>
            <span className="ratio-percentage">
              {ratio.lowRisk} ({((ratio.lowRisk / ratio.total) * 100).toFixed(1)}%)
            </span>
          </div>
          
          <div className="ratio-item">
            <span className="ratio-label">Medium Risk:</span>
            <div className="ratio-bar-container">
              <div 
                className="ratio-bar risk-medium" 
                style={{ width: `${(ratio.mediumRisk / ratio.total) * 100}%` }}
              ></div>
            </div>
            <span className="ratio-percentage">
              {ratio.mediumRisk} ({((ratio.mediumRisk / ratio.total) * 100).toFixed(1)}%)
            </span>
          </div>
          
          <div className="ratio-item">
            <span className="ratio-label">High Risk:</span>
            <div className="ratio-bar-container">
              <div 
                className="ratio-bar risk-high" 
                style={{ width: `${(ratio.highRisk / ratio.total) * 100}%` }}
              ></div>
            </div>
            <span className="ratio-percentage">
              {ratio.highRisk} ({((ratio.highRisk / ratio.total) * 100).toFixed(1)}%)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PastHistory;