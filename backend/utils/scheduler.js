/**
 * scheduler.js
 * Simple cron which runs every minute and looks for scheduled notifications within the last minute
 * and marks them as "sent". In production you'd trigger push notifications or call an external push provider.
 *
 * NOTE: This is a demo scheduler. For real-time alarms on the phone, rely on client-side local notifications.
 */

import cron from "node-cron";
import Notification from "../models/Notification.js";

const startScheduler = () => {
  // runs every minute
  cron.schedule("* * * * *", async () => {
    try {
      const now = new Date();
      const windowStart = new Date(now.getTime() - 60 * 1000); // 1 minute ago
      const windowEnd = new Date(now.getTime() + 60 * 1000);   // 1 minute ahead
      const notifs = await Notification.find({
        scheduledAt: { $gte: windowStart, $lte: windowEnd },
        sent: false
      }).limit(50).populate("medicine user");

      for (const n of notifs) {
        // Here you could call a push provider (FCM/APNs/Expo) to send a push notification.
        // For demo, we just mark as sent.
        n.sent = true;
        n.deliveredAt = new Date();
        await n.save();
        console.log("Marked notification sent for", n._id, "med:", n.medicine?.name);
      }
    } catch (err) {
      console.error("Scheduler error:", err);
    }
  });
};

export default startScheduler;
