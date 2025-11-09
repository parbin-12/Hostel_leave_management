import React, { useState, useEffect } from "react";
import API from "../api/axios";

export default function LeaveRequest() {
  const [reason, setReason] = useState("");
  const [leaveType, setLeaveType] = useState("medical"); 
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [leaves, setLeaves] = useState([]);
  const token = localStorage.getItem("token");

  
  useEffect(() => {
    const fetchLeaves = async () => {
      try {
        const res = await API.get("/leaves/status", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setLeaves(res.data);
      } catch (err) {
        console.error("Error fetching leaves:", err);
      }
    };
    fetchLeaves();
  }, [token]);

  
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post(
        "/leaves",
        { reason, leaveType, fromDate, toDate }, 
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setLeaves([...leaves, res.data]);
      setReason("");
      setLeaveType("medical");
      setFromDate("");
      setToDate("");
    } catch (err) {
      console.error("Submit error:", err.response?.data || err);
      alert("Failed to submit leave. Check console for details.");
    }
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Inter, sans-serif" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>Leave Request</h1>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          maxWidth: "400px",
          margin: "0 auto",
        }}
      >
        
        <select
          value={leaveType}
          onChange={(e) => setLeaveType(e.target.value)}
          required
          style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
        >
          <option value="medical">Medical</option>
          <option value="personal">Personal</option>
          <option value="emergency">Emergency</option>
          <option value="others">Others</option>
        </select>

        {/* Reason Input */}
        <input
          type="text"
          placeholder="Reason"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          required
          style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
        />

        {/* From Date */}
        <input
          type="date"
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
          required
          style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
        />

        {/* To Date */}
        <input
          type="date"
          value={toDate}
          onChange={(e) => setToDate(e.target.value)}
          required
          style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
        />

        <button
          type="submit"
          style={{
            padding: "12px",
            background: "#3182ce",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Submit Leave
        </button>
      </form>

      <h2 style={{ marginTop: "40px", textAlign: "center" }}>My Leaves</h2>
      {leaves.map((leave) => (
        <div
          key={leave._id}
          style={{
            margin: "10px auto",
            padding: "15px",
            maxWidth: "400px",
            borderRadius: "8px",
            background: "#f0f0f0",
          }}
        >
          <p>Type: {leave.leaveType}</p>
          <p>Reason: {leave.reason}</p>
          <p>
            Dates: {leave.fromDate.slice(0, 10)} → {leave.toDate.slice(0, 10)}
          </p>
          <p>Status: <strong>{leave.status}</strong></p>
        </div>
      ))}
    </div>
  );
}
