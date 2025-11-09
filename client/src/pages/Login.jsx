import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const adminCredentials = {
    email: "admin@hostel.com",
    password: "admin123",
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    // Hard-coded admin login
    if (email === adminCredentials.email && password === adminCredentials.password) {
      localStorage.setItem("token", "admin-token");
      localStorage.setItem("role", "admin");
      navigate("/dashboard");
      return;
    }

    // Student login via API
    try {
      const res = await axios.post("http://localhost:3000/api/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      if (res.data.role === "student") navigate("/leave-request");
      else navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>Welcome Back 👋</h2>
        <p className="subtitle">Login to your account</p>

        <form onSubmit={handleLogin} className="login-form">
          <div className="input-group">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <label>Email</label>
          </div>

          <div className="input-group">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <label>Password</label>
          </div>

          <button type="submit">Login</button>
        </form>

        {error && <p className="error">{error}</p>}

        <p className="register-link">
          Don’t have an account? <Link to="/register">Register</Link>
        </p>
      </div>

      {/* CSS */}
      <style jsx>{`
        .login-page {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          background: linear-gradient(135deg, #667eea, #764ba2);
          font-family: "Inter", sans-serif;
          padding: 20px;
        }

        .login-card {
          width: 100%;
          max-width: 380px;
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(12px);
          border-radius: 20px;
          padding: 40px 30px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          text-align: center;
          color: #fff;
        }

        h2 {
          font-size: 1.8rem;
          margin-bottom: 5px;
          color: #fff;
        }

        .subtitle {
          font-size: 0.9rem;
          color: #dcdcdc;
          margin-bottom: 25px;
        }

        .login-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .input-group {
          position: relative;
        }

        .input-group input {
          width: 100%;
          padding: 12px;
          border: none;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.2);
          color: #fff;
          outline: none;
          font-size: 14px;
          transition: 0.3s ease;
        }

        .input-group input:focus {
          background: rgba(255, 255, 255, 0.3);
        }

        .input-group label {
          position: absolute;
          top: 12px;
          left: 12px;
          color: #e0e0e0;
          font-size: 14px;
          transition: 0.3s ease;
          pointer-events: none;
        }

        .input-group input:focus + label,
        .input-group input:not(:placeholder-shown) + label {
          top: -8px;
          left: 10px;
          font-size: 12px;
          color: #fff;
          background: rgba(102, 126, 234, 0.6);
          padding: 0 6px;
          border-radius: 4px;
        }

        .login-form button {
          background: linear-gradient(135deg, #667eea, #764ba2);
          border: none;
          color: white;
          padding: 12px;
          font-size: 16px;
          font-weight: 600;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 10px rgba(102, 126, 234, 0.3);
        }

        .login-form button:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 15px rgba(118, 75, 162, 0.4);
        }

        .error {
          color: #ffbaba;
          background: rgba(255, 0, 0, 0.1);
          border-radius: 8px;
          padding: 8px;
          margin-top: 10px;
          font-size: 14px;
        }

        .register-link {
          margin-top: 20px;
          color: #e0e0e0;
        }

        .register-link a {
          color: #fff;
          font-weight: bold;
          text-decoration: underline;
        }

        @media (max-width: 480px) {
          .login-card {
            padding: 30px 20px;
          }
        }
      `}</style>
    </div>
  );
}
