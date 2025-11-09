import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("student");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    try {
      const res = await axios.post("http://localhost:3000/api/auth/register", {
        name,
        email,
        password,
        role,
      });

      setSuccess("Registration successful! Redirecting...");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="register-page">
      <div className="register-card">
        <h2>Create Account ✨</h2>
        <p className="subtitle">Join us and get started!</p>

        <form onSubmit={handleRegister} className="register-form">
          <div className="input-group">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <label>Name</label>
          </div>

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

          <div className="input-group">
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
            <label>Confirm Password</label>
          </div>

          <div className="input-group select-group">
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            >
              <option value="student">Student</option>
              <option value="admin">Admin</option>
            </select>
            <label>Role</label>
          </div>

          <button type="submit">Register</button>
        </form>

        {error && <p className="error">{error}</p>}
        {success && <p className="success">{success}</p>}

        <p className="login-link">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>

      {/* Modern Glassmorphism CSS */}
      <style jsx>{`
        .register-page {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          background: linear-gradient(135deg, #43cea2, #185a9d);
          font-family: "Inter", sans-serif;
          padding: 20px;
        }

        .register-card {
          width: 100%;
          max-width: 400px;
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(12px);
          border-radius: 20px;
          padding: 40px 30px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          text-align: center;
          animation: fadeIn 0.6s ease;
          color: #fff;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        h2 {
          font-size: 1.8rem;
          margin-bottom: 5px;
          color: #fff;
        }

        .subtitle {
          font-size: 0.9rem;
          color: #e0e0e0;
          margin-bottom: 25px;
        }

        .register-form {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .input-group {
          position: relative;
        }

        .input-group input,
        .input-group select {
          width: 100%;
          padding: 12px;
          border: none;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.2);
          color: #fff;
          outline: none;
          font-size: 14px;
          appearance: none;
          transition: 0.3s ease;
        }

        .input-group input:focus,
        .input-group select:focus {
          background: rgba(255, 255, 255, 0.3);
        }

        .input-group label {
          position: absolute;
          top: 12px;
          left: 12px;
          color: #dcdcdc;
          font-size: 14px;
          transition: 0.3s ease;
          pointer-events: none;
        }

        .input-group input:focus + label,
        .input-group input:not(:placeholder-shown) + label,
        .input-group select:focus + label,
        .input-group select:not([value=""]) + label {
          top: -8px;
          left: 10px;
          font-size: 12px;
          color: #fff;
          background: rgba(24, 90, 157, 0.6);
          padding: 0 6px;
          border-radius: 4px;
        }

        .register-form button {
          background: linear-gradient(135deg, #43cea2, #185a9d);
          border: none;
          color: white;
          padding: 12px;
          font-size: 16px;
          font-weight: 600;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 10px rgba(67, 206, 162, 0.3);
        }

        .register-form button:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 15px rgba(24, 90, 157, 0.4);
        }

        .error {
          color: #ffbaba;
          background: rgba(255, 0, 0, 0.1);
          border-radius: 8px;
          padding: 8px;
          margin-top: 10px;
          font-size: 14px;
        }

        .success {
          color: #baffc9;
          background: rgba(0, 255, 128, 0.1);
          border-radius: 8px;
          padding: 8px;
          margin-top: 10px;
          font-size: 14px;
        }

        .login-link {
          margin-top: 20px;
          color: #e0e0e0;
        }

        .login-link a {
          color: #fff;
          font-weight: bold;
          text-decoration: underline;
        }

        @media (max-width: 480px) {
          .register-card {
            padding: 30px 20px;
          }
        }
      `}</style>
    </div>
  );
}
