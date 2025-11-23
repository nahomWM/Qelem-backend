import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import loginimg from './assets/img/qelemlogin.png'

const LoginPage = ({ onLogin }) => {
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = onLogin(formData);
    if (!success) {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="d-flex vh-100">
      {/* Left side background */}
      <div
        className="w-100 d-none d-md-block"
        style={{
          backgroundImage:
            `url(${loginimg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      ></div>

      {/* Right side login form */}
      <div className="w-100 w-md-50 d-flex align-items-center justify-content-center bg-white">
        <div className="p-2" style={{ maxWidth: "400px", width: "100%" }}>
          <h3 className="fw-bold mb-2">Welcome Back 👋</h3>
          <p className="text-muted mb-4">Please login to continue</p>

          {/* Error */}
          {error && <div className="alert alert-danger">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3 text-start">
              <label className="form-label">Username</label>
              <input
                type="text"
                name="username"
                className="form-control p-2"
                placeholder="Enter your username"
                value={formData.username}
                onChange={handleChange}
              />
            </div>
            <div className="mb-3 text-start">
              <label className="form-label">Password</label>
              <input
                type="password"
                name="password"
                className="form-control p-2"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
              />
            </div>
            <button type="submit" className="btn btn-primary w-100">
              Login
            </button>
          </form>

          <div className="mt-3 text-start">
            <a href="/forgot-password" className="text-primary fw-semibold">
              Forgot Password?
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
