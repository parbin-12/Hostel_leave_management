import axios from "axios";
import LeaveRequest from "../models/LeaveRequest.js";

export const submitLeave = async (req, res) => {
  const { reason, leaveType, fromDate, toDate, attendancePercentage, previousLeaves } = req.body;

  try {
    if (!reason || !leaveType || !fromDate || !toDate) {
      return res.status(400).json({ message: "Please provide all required fields." });
    }

    const from = new Date(fromDate);
    const to = new Date(toDate);
    const duration = Math.ceil((to - from) / (1000 * 60 * 60 * 24));

    const mlResponse = await axios.post("http://127.0.0.1:5000/predict", {
      leave_type: leaveType,
      duration,
      attendance_percentage: attendancePercentage || 0,
      previous_leaves: previousLeaves || 0,
    });

    const { prediction, confidence } = mlResponse.data;
    const normalizedPrediction =
      prediction && prediction.toLowerCase().includes("approve")
        ? "Approved"
        : "Rejected";

    const leave = await LeaveRequest.create({
      user: req.user.id,
      reason,
      leaveType,
      fromDate,
      toDate,
      duration,
      attendancePercentage: attendancePercentage || 0,
      previousLeaves: previousLeaves || 0,
      aiPrediction: normalizedPrediction,
      aiConfidence: confidence || null,
      createdAt: new Date(),
    });

    res.status(201).json({
      message: "Leave submitted successfully",
      leave,
      mlPrediction: normalizedPrediction,
      confidence,
    });
  } catch (err) {
    console.error("Leave submission error:", err);
    res.status(500).json({ message: "Failed to submit leave", error: err.message });
  }
};

export const getLeaves = async (req, res) => {
  try {
    const leaves = await LeaveRequest.find()
      .populate("user", "name email role")
      .sort({ createdAt: -1 });
    res.json(leaves);
  } catch (err) {
    console.error("Fetch error:", err);
    res.status(500).json({ message: "Failed to fetch leaves", error: err.message });
  }
};

export const updateLeaveStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const leave = await LeaveRequest.findById(req.params.id);
    if (!leave) return res.status(404).json({ message: "Leave not found" });

    leave.status = status;
    leave.reviewedBy = req.user.id;
    leave.reviewedAt = new Date();

    await leave.save();
    res.json({ message: `Leave ${status}`, leave });
  } catch (err) {
    console.error("Update error:", err);
    res.status(500).json({ message: "Failed to update leave", error: err.message });
  }
};

export const getUserLeaves = async (req, res) => {
  try {
    const leaves = await LeaveRequest.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(leaves);
  } catch (err) {
    console.error("User fetch error:", err);
    res.status(500).json({ message: "Failed to fetch your leaves", error: err.message });
  }
};
