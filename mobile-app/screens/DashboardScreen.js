import React, { useEffect, useState } from "react";
import { View, Text, Button, FlatList } from "react-native";
import { getUpcomingNotifications } from "../services/notificationService";
import { scheduleNotificationAt } from "../utils/notificationHelper";

export default function DashboardScreen() {
  const [upcoming, setUpcoming] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const data = await getUpcomingNotifications();
        setUpcoming(data);
        // Schedule local notifications for each upcoming server notification
        data.forEach((n) => {
          const scheduled = new Date(n.scheduledAt);
          const title = `Time to take ${n.medicine?.name || "medication"}`;
          const body = `Dosage: ${n.medicine?.dosage || ""}`;
          scheduleNotificationAt(title, body, scheduled, { notificationId: n._id });
        });
      } catch (e) {
        console.warn("fetch upcoming error", e);
      }
    })();
  }, []);

  return (
    <View style={{ flex: 1, padding: 12 }}>
      <Text style={{ fontSize: 18, fontWeight: "700", marginBottom: 10 }}>Upcoming reminders</Text>
      <FlatList
        data={upcoming}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={{ padding: 10, backgroundColor: "#fff", marginBottom: 8, borderRadius: 8 }}>
            <Text style={{ fontWeight: "700" }}>{item.medicine?.name}</Text>
            <Text>{new Date(item.scheduledAt).toLocaleString()}</Text>
          </View>
        )}
      />
    </View>
  );
}
