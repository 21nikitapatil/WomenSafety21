import React, { useState } from "react";
import "../styles/Feed.css";

const Feed = () => {
  const [showForm, setShowForm] = useState(false);
  const [cameras, setCameras] = useState([
    { id: 1, name: "CCTV 1", port: "8080" },
    { id: 2, name: "CCTV 2", port: "8081" },
    { id: 3, name: "CCTV 3", port: "8082" },
    { id: 4, name: "CCTV 4", port: "8083" },
    { id: 5, name: "CCTV 5", port: "8084" },
    { id: 6, name: "CCTV 6", port: "8085" },
  ]);
    
  const [newCamera, setNewCamera] = useState({ name: "", port: "" });
  
  const handleAddCamera = () => {
    if (newCamera.name && newCamera.port) {
      setCameras([...cameras, { id: cameras.length + 1, ...newCamera }]);
      setNewCamera({ name: "", port: "" });
      setShowForm(false);
    }
  };
  
  return (
    <div className="feed-container">
      <div className="feed-header">
        <h2 className="page-title">Live CCTV Feed</h2>
        <button
          className="add-button"
          onClick={() => setShowForm(true)}
        >
          Add New CCTV Camera
        </button>
      </div>
          
      <div className="camera-grid">
        {cameras.map((camera) => (
          <div key={camera.id} className="camera-card">
            <h3 className="camera-title">{camera.name}</h3>
            <p className="camera-port">Port: {camera.port}</p>
            <div className="feed-placeholder">
              Live Feed
            </div>
          </div>
        ))}
      </div>
    
      {showForm && (
        <div className="modal-overlay">
          <div className="modal-container">
            <h2 className="modal-title">Add New CCTV Camera</h2>
            <input
              type="text"
              placeholder="CCTV Name"
              value={newCamera.name}
              onChange={(e) => setNewCamera({ ...newCamera, name: e.target.value })}
              className="form-input"
            />
            <input
              type="text"
              placeholder="Port Number"
              value={newCamera.port}
              onChange={(e) => setNewCamera({ ...newCamera, port: e.target.value })}
              className="form-input"
            />
            <div className="button-group">
              <button
                className="cancel-button"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
              <button
                className="submit-button"
                onClick={handleAddCamera}
              >
                Add Camera
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Feed;