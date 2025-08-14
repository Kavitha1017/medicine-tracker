import React, { useEffect, useState } from "react";
import { View, Text, FlatList } from "react-native";
import CalendarView from "../components/CalendarView";
import { getUpcomingNotifications } from "../services/notificationService";

export default function CalendarScreen() {
  const [marked, setMarked] = useState({});
  const [events, setEvents] = useState({});

  useEffect(() => {
    (async () => {
      try {
        const notifs = await getUpcomingNotifications();
        const markObj = {};
        const ev = {};
        for (const n of notifs) {
          const dateStr = new Date(n.scheduledAt).toISOString().split("T")[0];
          markObj[dateStr] = { marked: true };
          ev[dateStr] = ev[dateStr] || [];
          ev[dateStr].push(n);
        }
        setMarked(markObj);
        setEvents(ev);
      } catch (e) {
        console.warn(e);
      }
    })();
  }, []);

  const handleDayPress = (day) => {
    // show events of that day
    const list = events[day.dateString] || [];
    if (list.length === 0) {
      alert("No reminders for this day");
    } else {
      alert(list.map((l) => `${l.medicine?.name} - ${new Date(l.scheduledAt).toLocaleTimeString()}`).join("\n"));
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <CalendarView markedDates={marked} onDayPress={handleDayPress} />
      <View style={{ padding: 12 }}>
        <Text style={{ fontWeight: "700", marginBottom: 8 }}>Upcoming Reminders</Text>
        <FlatList
          data={Object.values(events).flat()}
          keyExtractor={(i) => i._id}
          renderItem={({ item }) => (
            <View style={{ padding: 10, backgroundColor: "#fff", marginBottom: 8, borderRadius: 8 }}>
              <Text style={{ fontWeight: "700" }}>{item.medicine?.name}</Text>
              <Text>{new Date(item.scheduledAt).toLocaleString()}</Text>
            </View>
          )}
        />
      </View>
    </View>
  );
}
