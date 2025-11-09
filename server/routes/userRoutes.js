import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { getProfile } from "../controllers/userController.js";

const router = express.Router();

// Route to get profile (only for logged-in users)
router.get("/profile", protect, getProfile);

export default router;
