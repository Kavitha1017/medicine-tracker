import express from "express";
import { uploadPrescription, uploadMiddleware } from "../controllers/prescriptionController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

// single file field name "file"
router.post("/upload", authMiddleware, uploadMiddleware.single("file"), uploadPrescription);

export default router;
