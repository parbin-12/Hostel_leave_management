import express from "express";
import {
  submitLeave,
  getLeaves,
  updateLeaveStatus,
  getUserLeaves,
} from "../controllers/leaveController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Student submits leave
router.post("/", protect, submitLeave);

// Admin gets all leaves
router.get("/", protect, admin, getLeaves);

// Admin approves/rejects leave
router.put("/:id", protect, admin, updateLeaveStatus);

// Student fetches their own leaves
router.get("/status", protect, getUserLeaves);

export default router;
