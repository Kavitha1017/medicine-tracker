import React, { useEffect, useState } from "react";
import { View, FlatList, Text } from "react-native";
import API from "../services/api";
import MedicineCard from "../components/MedicineCard";

export default function MedicineListScreen() {
  const [meds, setMeds] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const res = await API.get("/medicines");
        setMeds(res.data);
      } catch (e) {
        console.warn("fetch medicines", e);
      }
    })();
  }, []);

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <Text style={{ fontSize: 18, fontWeight: "700", marginBottom: 10 }}>My Medicines</Text>
      <FlatList
        data={meds}
        keyExtractor={(i) => i._id}
        renderItem={({ item }) => <MedicineCard medicine={item} />}
        ListEmptyComponent={<Text>No medicines found. Upload a prescription to add.</Text>}
      />
    </View>
  );
}
