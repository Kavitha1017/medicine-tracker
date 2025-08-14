import Notification from "../models/Notification.js";
import Medicine from "../models/Medicine.js";

/**
 * Return upcoming notifications for the user (e.g., next 7 days or not sent)
 */
export const getUpcomingNotifications = async (req, res, next) => {
  try {
    const now = new Date();
    const future = new Date();
    future.setDate(future.getDate() + 30); // next 30 days
    const notifications = await Notification.find({
      user: req.user._id,
      scheduledAt: { $gte: now, $lte: future },
      sent: false
    }).populate("medicine");
    res.json(notifications);
  } catch (err) {
    next(err);
  }
};

/**
 * Mark notification as delivered (mobile app calls when notification fired)
 */
export const markDelivered = async (req, res, next) => {
  try {
    const { id } = req.params;
    const notif = await Notification.findOneAndUpdate(
      { _id: id, user: req.user._id },
      { sent: true, deliveredAt: new Date() },
      { new: true }
    );
    res.json(notif);
  } catch (err) {
    next(err);
  }
};
