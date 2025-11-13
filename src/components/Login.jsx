import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";


const Login = () => {
  const [credentials, setCredentials] = useState({ name: "", adminId: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (credentials.name && credentials.adminId && credentials.password) {
      navigate("/dashboard");
    } else {
      alert("Please fill all fields correctly");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Admin Login</h2>
        <form onSubmit={handleSubmit} className="login-form">
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={credentials.name}
            onChange={handleChange}
            required
            className="form-input"
          />
          <input
            type="text"
            name="adminId"
            placeholder="Admin ID"
            value={credentials.adminId}
            onChange={handleChange}
            required
            className="form-input"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={credentials.password}
            onChange={handleChange}
            required
            className="form-input"
          />
          <button
            type="submit"
            className="login-button"
          >
            Login
          </button>
        </form>
        <button
          onClick={() => navigate("/dashboard")}
          className="next-button"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Login;