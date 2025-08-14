import mongoose from "mongoose";

const NotificationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  medicine: { type: mongoose.Schema.Types.ObjectId, ref: "Medicine", required: true },
  scheduledAt: { type: Date, required: true },
  sent: { type: Boolean, default: false },
  deliveredAt: { type: Date }
}, { timestamps: true });

export default mongoose.model("Notification", NotificationSchema);
