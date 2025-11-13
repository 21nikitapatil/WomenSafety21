import React from "react";
import "../styles/HotspotAreas.css";// Assuming you'll save the CSS in this file

const HotspotAreas = () => {
  // Sample data for hotspot areas
  const hotspotData = [
    { id: 1, area: "Area 1", riskPercentage: 85 },
    { id: 2, area: "Area 2", riskPercentage: 78 },
    { id: 3, area: "Area 3", riskPercentage: 92 },
    { id: 4, area: "Area 4", riskPercentage: 60 },
    { id: 5, area: "Area 5", riskPercentage: 95 },
    { id: 6, area: "Area 6", riskPercentage: 72 },
  ];

  // Function to determine risk level class
  const getRiskLevelClass = (percentage) => {
    if (percentage >= 80) return "risk-high";
    if (percentage >= 70) return "risk-medium";
    return "risk-low";
  };

  return (
    <div className="hotspot-container">
      <h2 className="page-title">Hotspot Areas</h2>
      
      {/* Hotspot Table */}
      <div className="table-container">
        <table className="hotspot-table">
          <thead>
            <tr className="table-header">
              <th>Area Name</th>
              <th>Risk Percentage</th>
            </tr>
          </thead>
          <tbody>
            {hotspotData.map((item) => (
              <tr key={item.id} className="table-row">
                <td className="table-cell">{item.area}</td>
                <td className="risk-cell">
                  <div 
                    className={`risk-indicator ${getRiskLevelClass(item.riskPercentage)}`} 
                    style={{ width: `${item.riskPercentage}px`, maxWidth: '120px' }}
                  ></div>
                  {item.riskPercentage}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default HotspotAreas;