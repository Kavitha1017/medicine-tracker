import API from "./api";

/**
 * Fetch upcoming notifications (backend route)
 */
export const getUpcomingNotifications = async () => {
  const res = await API.get("/notifications/upcoming");
  return res.data;
};

/**
 * Mark notification delivered (backend)
 */
export const markNotificationDelivered = async (id) => {
  const res = await API.post(`/notifications/${id}/delivered`);
  return res.data;
};
