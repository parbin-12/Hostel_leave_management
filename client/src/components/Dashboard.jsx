import React, { useEffect, useState } from "react";
import API from "../api/axios";
import {
  PieChart, Pie, Cell, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid
} from "recharts";

export default function Dashboard() {
  const [leaves, setLeaves] = useState([]);
  const [stats, setStats] = useState(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchLeaves = async () => {
      try {
        const res = await API.get("/leaves", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setLeaves(res.data);

        // Calculate analytics
        const approved = res.data.filter(l => l.status === "approved").length;
        const rejected = res.data.filter(l => l.status === "rejected").length;
        const pending = res.data.filter(l => l.status === "pending").length;

        const typesCount = {};
        res.data.forEach(l => {
          typesCount[l.leaveType] = (typesCount[l.leaveType] || 0) + 1;
        });

        setStats({
          approved,
          rejected,
          pending,
          total: res.data.length,
          types: Object.entries(typesCount).map(([type, count]) => ({
            type,
            count
          })),
        });
      } catch (err) {
        console.error(err);
        alert("Failed to fetch leave requests. Make sure you are logged in as admin.");
      }
    };
    fetchLeaves();
  }, [token]);

  const handleStatus = async (id, status) => {
    try {
      await API.put(
        `/leaves/${id}`,
        { status },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setLeaves((prev) =>
        prev.map((l) => (l._id === id ? { ...l, status } : l))
      );
    } catch (err) {
      console.error(err);
      alert("Failed to update leave status.");
    }
  };

  const COLORS = ["#00C49F", "#FF8042", "#FFBB28"];

  return (
    <div className="dashboard">
      <h1>Admin Dashboard</h1>

      {/* ---------- Analytics Section ---------- */}
      {stats && (
        <div className="analytics">
          <div className="chart-card">
            <h3>Leave Status Overview</h3>
            <PieChart width={300} height={300}>
              <Pie
                data={[
                  { name: "Approved", value: stats.approved },
                  { name: "Rejected", value: stats.rejected },
                  { name: "Pending", value: stats.pending },
                ]}
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                label
              >
                {COLORS.map((c, i) => <Cell key={i} fill={c} />)}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </div>

          <div className="chart-card">
            <h3>Leave Requests by Type</h3>
            <BarChart
              width={400}
              height={300}
              data={stats.types}
              margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="type" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#82ca9d" />
            </BarChart>
          </div>
        </div>
      )}

      {/* ---------- Existing Leave List ---------- */}
      <div className="leaves-list">
        {leaves.length === 0 ? (
          <p className="no-leaves">No leave requests found.</p>
        ) : (
          leaves.map((leave) => (
            <div key={leave._id} className="leave-card">
              <div className="user-info">
                <span className="name">{leave.user?.name}</span>
                <span className="email">{leave.user?.email}</span>
              </div>

              <div className="reason">Reason: {leave.reason}</div>
              <div className="dates">
                📅 {leave.fromDate.slice(0, 10)} → {leave.toDate.slice(0, 10)}
              </div>

              <div className={`status ${leave.status}`}>
                <strong>Status:</strong> {leave.status.toUpperCase()}
              </div>

              {leave.aiPrediction && (
                <div className="prediction-container">
                  <div
                    className={`prediction-label ${leave.aiPrediction.toLowerCase()}`}
                  >
                    ML Prediction: {leave.aiPrediction}
                  </div>
                  {leave.aiConfidence && (
                    <div className="prediction-bar" title={`${leave.aiConfidence}% confidence`}>
                      <div
                        className={`bar ${leave.aiPrediction.toLowerCase()}`}
                        style={{ width: `${leave.aiConfidence}%` }}
                      ></div>
                    </div>
                  )}
                </div>
              )}

              {leave.status === "pending" && (
                <div className="buttons">
                  <button
                    className="approve"
                    onClick={() => handleStatus(leave._id, "approved")}
                  >
                    Approve
                  </button>
                  <button
                    className="reject"
                    onClick={() => handleStatus(leave._id, "rejected")}
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* ---------- FULL CSS STYLING ---------- */}
      <style jsx>{`
        .dashboard {
          background-color: #f7f8fc;
          min-height: 100vh;
          padding: 40px 60px;
          font-family: "Poppins", sans-serif;
        }

        h1 {
          text-align: center;
          margin-bottom: 40px;
          color: #2c3e50;
          font-size: 2rem;
          font-weight: 600;
        }

        .analytics {
          display: flex;
          justify-content: center;
          gap: 40px;
          margin-bottom: 40px;
          flex-wrap: wrap;
        }

        .chart-card {
          background: #ffffff;
          padding: 25px;
          border-radius: 16px;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
          text-align: center;
          transition: transform 0.3s ease;
        }

        .chart-card:hover {
          transform: translateY(-4px);
        }

        .chart-card h3 {
          margin-bottom: 20px;
          color: #34495e;
        }

        .leaves-list {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
          gap: 25px;
        }

        .leave-card {
          background: #ffffff;
          border-radius: 14px;
          padding: 20px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
        }

        .leave-card:hover {
          transform: translateY(-3px);
        }

        .user-info {
          display: flex;
          flex-direction: column;
          margin-bottom: 10px;
        }

        .name {
          font-weight: 600;
          color: #2c3e50;
        }

        .email {
          font-size: 0.9rem;
          color: #7f8c8d;
        }

        .reason {
          font-size: 0.95rem;
          color: #34495e;
          margin-bottom: 10px;
        }

        .dates {
          font-size: 0.9rem;
          color: #555;
          margin-bottom: 10px;
        }

        .status {
          display: inline-block;
          padding: 6px 12px;
          border-radius: 8px;
          font-weight: 500;
          color: #fff;
          text-transform: capitalize;
          margin-bottom: 10px;
        }

        .status.approved {
          background-color: #27ae60;
        }

        .status.rejected {
          background-color: #e74c3c;
        }

        .status.pending {
          background-color: #f1c40f;
        }

        .buttons {
          display: flex;
          justify-content: space-between;
          margin-top: 15px;
        }

        button.approve,
        button.reject {
          flex: 1;
          padding: 8px 12px;
          margin: 0 5px;
          border: none;
          border-radius: 8px;
          color: #fff;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        button.approve {
          background-color: #27ae60;
        }

        button.approve:hover {
          background-color: #219150;
        }

        button.reject {
          background-color: #e74c3c;
        }

        button.reject:hover {
          background-color: #c0392b;
        }

        .prediction-container {
          margin-top: 10px;
        }

        .prediction-label {
          font-size: 0.9rem;
          font-weight: 500;
          margin-bottom: 6px;
        }

        .prediction-label.approved {
          color: #27ae60;
        }

        .prediction-label.rejected {
          color: #e74c3c;
        }

        .prediction-bar {
          height: 8px;
          background-color: #ecf0f1;
          border-radius: 6px;
          overflow: hidden;
        }

        .prediction-bar .bar {
          height: 100%;
          border-radius: 6px;
        }

        .prediction-bar .bar.approved {
          background-color: #27ae60;
        }

        .prediction-bar .bar.rejected {
          background-color: #e74c3c;
        }

        .no-leaves {
          text-align: center;
          font-size: 1.1rem;
          color: #7f8c8d;
        }
      `}</style>
    </div>
  );
}
