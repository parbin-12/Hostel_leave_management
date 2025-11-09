import mongoose from "mongoose";

const leaveRequestSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    reason: { type: String, required: true },
    leaveType: {
      type: String,
      enum: ["medical", "personal", "emergency", "others"],
      required: true,
    },
    fromDate: { type: Date, required: true },
    toDate: { type: Date, required: true },
    duration: { type: Number, required: true },
    attendancePercentage: { type: Number, default: null },
    previousLeaves: { type: Number, default: 0 },
    aiPrediction: {
      type: String,
      enum: ["Approved", "Rejected"],
      default: null,
    },
    aiConfidence: { type: Number, default: null },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    reviewedAt: { type: Date, default: null },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

leaveRequestSchema.pre("save", function (next) {
  if (this.fromDate && this.toDate) {
    const diff = Math.ceil((this.toDate - this.fromDate) / (1000 * 60 * 60 * 24));
    this.duration = Math.max(diff, 1);
  }
  next();
});

export default mongoose.model("LeaveRequest", leaveRequestSchema);
