import React from "react";
import { View, Text } from "react-native";
import { Calendar } from "react-native-calendars";

/**
 * Minimal calendar view that accepts `markedDates` prop
 * markedDates example: { "2025-08-11": { marked: true, dots: [...] } }
 */
export default function CalendarView({ markedDates = {}, onDayPress = () => {} }) {
  return (
    <View style={{ flex: 1 }}>
      <Calendar
        onDayPress={(day) => onDayPress(day)}
        markedDates={markedDates}
      />
    </View>
  );
}
