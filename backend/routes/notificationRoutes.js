import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import { getUpcomingNotifications, markDelivered } from "../controllers/notificationController.js";

const router = express.Router();

router.use(authMiddleware);
router.get("/upcoming", getUpcomingNotifications);
router.post("/:id/delivered", markDelivered);

export default router;
