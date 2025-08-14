import mongoose from "mongoose";

const MedicineSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  name: { type: String, required: true },
  form: { type: String }, // e.g., tablet, syrup
  dosage: { type: String }, // e.g., "500 mg", "2 teaspoons"
  frequency: { type: String }, // e.g., "twice a day"
  times: [{ type: String }], // times in "HH:MM" (24h) format for scheduling
  startDate: { type: Date },
  endDate: { type: Date },
  notes: { type: String },
  sourcePrescriptionUrl: { type: String }
}, { timestamps: true });

export default mongoose.model("Medicine", MedicineSchema);
