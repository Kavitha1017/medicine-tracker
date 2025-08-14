import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function MedicineCard({ medicine }) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{medicine.name}</Text>
      <Text style={styles.meta}>Dosage: {medicine.dosage || "—"}</Text>
      <Text style={styles.meta}>Times: {medicine.times ? medicine.times.join(", ") : "—"}</Text>
      <Text style={styles.meta}>From: {medicine.startDate ? new Date(medicine.startDate).toLocaleDateString() : "—"}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 12, backgroundColor: "#fff", borderRadius: 8, marginBottom: 10, marginHorizontal: 10 },
  name: { fontSize: 18, fontWeight: "700" },
  meta: { marginTop: 4, color: "#444" }
});
