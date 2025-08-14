import multer from "multer";
import cloudinary from "../config/cloudinary.js";
import { recognizePrescription } from "../utils/ocrProcessor.js";
import Medicine from "../models/Medicine.js";
import Notification from "../models/Notification.js";

// configure multer (memory storage -> upload to cloudinary)
const storage = multer.memoryStorage();
export const uploadMiddleware = multer({ storage });

export const uploadPrescription = async (req, res, next) => {
  try {
    // req.file is expected (single file)
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    // upload to cloudinary
    const uploadResult = await cloudinary.uploader.upload_stream(
      { resource_type: "image", folder: "prescriptions" },
      async (error, result) => {
        if (error) return next(error);
        // result.secure_url has the uploaded image URL
        try {
          // OCR extraction
          const ocrText = await recognizePrescription(result.secure_url);
          // parse the OCR text to medicines (returns array)
          const parsed = parseMedicinesFromText(ocrText);

          // create medicine records for each parsed medicine
          const createdMedicines = [];
          for (const med of parsed) {
            const medDoc = await Medicine.create({
              user: req.user._id,
              name: med.name || "Unknown",
              form: med.form || "",
              dosage: med.dosage || "",
              frequency: med.frequency || "",
              times: med.times || [],
              startDate: med.startDate || new Date(),
              endDate: med.endDate || med.startDate ? med.endDate : new Date(Date.now() + 7*24*60*60*1000),
              notes: med.notes || "",
              sourcePrescriptionUrl: result.secure_url
            });
            createdMedicines.push(medDoc);

            // create Notification records for each time between start/end
            if (medDoc.times && medDoc.times.length) {
              const start = medDoc.startDate || new Date();
              const end = medDoc.endDate || new Date(start.getTime() + 7*24*60*60*1000);
              // create simple schedule for each date between start and end
              let curr = new Date(start);
              while (curr <= end) {
                for (const timeStr of medDoc.times) {
                  const [hh, mm] = timeStr.split(":").map(Number);
                  const scheduled = new Date(curr);
                  scheduled.setHours(hh, mm, 0, 0);
                  // only schedule future times
                  if (scheduled > new Date()) {
                    await Notification.create({
                      user: req.user._id,
                      medicine: medDoc._id,
                      scheduledAt: scheduled
                    });
                  }
                }
                curr.setDate(curr.getDate() + 1);
              }
            }
          }

          res.json({ message: "Uploaded and parsed", medicines: createdMedicines, ocrText });
        } catch (err) {
          next(err);
        }
      }
    );

    // send buffer to cloudinary upload_stream
    uploadResult.end(req.file.buffer);
  } catch (err) {
    next(err);
  }
};

/**
 * Very simple heuristic parser for OCR text:
 * - splits lines and finds patterns like "Paracetamol 500mg - 1 tab twice daily"
 * - This is for demonstration. You should replace with a stronger NLP parser or manual review.
 */
function parseMedicinesFromText(text) {
  if (!text) return [];
  const lines = text.split("\n").map(l => l.trim()).filter(Boolean);
  const meds = [];

  const timeKeywords = ["morning", "noon", "night", "bed", "nightly", "breakfast", "dinner", "lunch"];
  const numberTimeMap = {
    "once": 1,
    "twice": 2,
    "thrice": 3
  };

  for (const line of lines) {
    // naive detection: look for mg or ml or tablet/tds/od/bd etc
    if (/mg|ml|tablet|tab|capsule|cap|syrup|once|twice|bd|tds|od/i.test(line)) {
      const med = { name: "", dosage: "", frequency: "", times: [] , startDate: new Date(), endDate: null, notes: ""};
      // extract name (text before digits+unit)
      const nameMatch = line.match(/^([A-Za-z\-\s]+)\s+\d/);
      if (nameMatch) med.name = nameMatch[1].trim();
      // dosage
      const doseMatch = line.match(/(\d+\s?(mg|ml|mcg|g))/i);
      if (doseMatch) med.dosage = doseMatch[0];
      // frequency words
      const freqMatch = line.match(/(once|twice|thrice|bd|tds|od|daily|nightly|every\s+\d+\s+hours)/i);
      if (freqMatch) med.frequency = freqMatch[0];
      // times detection - naive mapping
      if (/morning/i.test(line)) med.times.push("08:00");
      if (/noon|lunch/i.test(line)) med.times.push("13:00");
      if (/night|nightly|bed/i.test(line)) med.times.push("21:00");
      if (/bd/i.test(line) || /twice/i.test(line)) med.times = med.times.length ? med.times : ["09:00","21:00"];
      if (/once/i.test(line)) med.times = med.times.length ? med.times : ["09:00"];
      // fallback: if no name extracted, set whole line
      if (!med.name) med.name = line.substring(0, 30);
      meds.push(med);
    }
  }
  return meds;
}
