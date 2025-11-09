import React, { useEffect, useState } from "react";
import API from "../api/axios";

export default function LeaveStatus() {
  const [leaves, setLeaves] = useState([]);

  useEffect(() => {
    const fetchLeaves = async () => {
      try {
        const res = await API.get("/leaves/status");
        setLeaves(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchLeaves();
  }, []);

  return (
    <div className="leave-status-page">
      <div className="status-card">
        <h1>My Leave Status</h1>

        {leaves.length === 0 ? (
          <p className="no-leave">No leave requests found.</p>
        ) : (
          <ul className="leave-list">
            {leaves.map((leave) => (
              <li key={leave._id} className="leave-item">
                <div className="leave-header">
                  <strong>{leave.reason}</strong>
                  <span className={`status-badge ${leave.status}`}>
                    {leave.status.toUpperCase()}
                  </span>
                </div>
                <p className="leave-dates">
                  📅 {leave.fromDate.slice(0, 10)} → {leave.toDate.slice(0, 10)}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Modern Glassmorphism CSS */}
      <style jsx>{`
        .leave-status-page {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%);
          font-family: "Inter", system-ui, sans-serif;
          padding: 20px;
        }

        .status-card {
          background: rgba(255, 255, 255, 0.25);
          box-shadow: 0 8px 32px rgba(31, 38, 135, 0.2);
          backdrop-filter: blur(10px);
          border-radius: 16px;
          border: 1px solid rgba(255, 255, 255, 0.3);
          width: 100%;
          max-width: 650px;
          padding: 35px 30px;
          color: #1a202c;
          animation: fadeIn 0.6s ease-in-out;
        }

        .status-card h1 {
          text-align: center;
          margin-bottom: 25px;
          font-size: 2rem;
          font-weight: 700;
          color: #2d3748;
        }

        .leave-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .leave-item {
          background: rgba(255, 255, 255, 0.85);
          border-radius: 12px;
          padding: 18px;
          transition: all 0.25s ease;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          border-left: 6px solid transparent;
        }

        .leave-item:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 18px rgba(0, 0, 0, 0.1);
        }

        .leave-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }

        .leave-header strong {
          font-size: 1.05rem;
          color: #2d3748;
        }

        .status-badge {
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.5px;
          color: white;
        }

        .status-badge.approved {
          background: linear-gradient(135deg, #38a169, #68d391);
        }

        .status-badge.pending {
          background: linear-gradient(135deg, #f6ad55, #fbd38d);
          color: #1a202c;
        }

        .status-badge.rejected {
          background: linear-gradient(135deg, #f56565, #fc8181);
        }

        .leave-dates {
          margin: 0;
          font-size: 0.95rem;
          color: #4a5568;
        }

        .no-leave {
          text-align: center;
          color: #2d3748;
          font-weight: 500;
          background: rgba(255, 255, 255, 0.6);
          border-radius: 10px;
          padding: 12px;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 500px) {
          .status-card {
            padding: 25px 20px;
          }
        }
      `}</style>
    </div>
  );
}
