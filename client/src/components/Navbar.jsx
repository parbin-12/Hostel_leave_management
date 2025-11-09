import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="nav-content">
        <h2 className="brand">🏫 Hostel Portal</h2>

        <div className="nav-links">
          <Link to="/dashboard" className={isActive("/dashboard") ? "active" : ""}>
            Dashboard
          </Link>
          <Link to="/leave-request" className={isActive("/leave-request") ? "active" : ""}>
            Leave Request
          </Link>
          <Link to="/leave-status" className={isActive("/leave-status") ? "active" : ""}>
            Leave Status
          </Link>
          <Link to="/profile" className={isActive("/profile") ? "active" : ""}>
            Profile
          </Link>

          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </div>

      {/* Modern Glassmorphism Navbar */}
      <style jsx>{`
        .navbar {
          position: sticky;
          top: 0;
          z-index: 1000;
          background: rgba(255, 255, 255, 0.25);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.2);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          padding: 12px 0;
          font-family: "Inter", system-ui, sans-serif;
        }

        .nav-content {
          max-width: 1000px;
          margin: 0 auto;
          padding: 0 25px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .brand {
          font-weight: 700;
          font-size: 1.2rem;
          color: #2d3748;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .nav-links a {
          text-decoration: none;
          color: #2d3748;
          font-weight: 600;
          font-size: 0.95rem;
          padding: 8px 14px;
          border-radius: 10px;
          transition: all 0.25s ease-in-out;
          position: relative;
        }

        .nav-links a:hover {
          background: rgba(255, 255, 255, 0.4);
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
        }

        .nav-links a.active {
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          box-shadow: 0 4px 10px rgba(118, 75, 162, 0.4);
        }

        .logout-btn {
          background: linear-gradient(135deg, #f56565, #fc8181);
          color: white;
          border: none;
          border-radius: 10px;
          padding: 8px 16px;
          font-weight: 600;
          font-size: 0.95rem;
          cursor: pointer;
          transition: all 0.25s ease-in-out;
        }

        .logout-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 10px rgba(252, 129, 129, 0.4);
        }

        @media (max-width: 700px) {
          .nav-content {
            flex-direction: column;
            gap: 10px;
          }

          .nav-links {
            flex-wrap: wrap;
            justify-content: center;
            gap: 10px;
          }

          .brand {
            font-size: 1.1rem;
          }
        }
      `}</style>
    </nav>
  );
}
