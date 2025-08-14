import React, { useState } from "react";
import { View, Button, Text, ActivityIndicator } from "react-native";
import { pickImageAndUpload } from "../services/prescriptionService";
import { getUpcomingNotifications } from "../services/notificationService";
import { scheduleNotificationAt } from "../utils/notificationHelper";

export default function UploadPrescriptionScreen() {
  const [loading, setLoading] = useState(false);
  const [ocrText, setOcrText] = useState("");
  const [message, setMessage] = useState("");

  const handleUpload = async () => {
    try {
      setLoading(true);
      setMessage("");
      const res = await pickImageAndUpload();
      if (!res) {
        setMessage("No image selected");
        setLoading(false);
        return;
      }
      setOcrText(res.ocrText || "");

      // fetch upcoming notifications created by server and schedule locally
      const notifs = await getUpcomingNotifications();
      for (const n of notifs) {
        const date = new Date(n.scheduledAt);
        await scheduleNotificationAt(
          `Time to take ${n.medicine?.name}`,
          `Dose: ${n.medicine?.dosage || ""}`,
          date,
          { notificationId: n._id }
        );
      }

      setMessage("Uploaded and scheduled local reminders");
    } catch (e) {
      console.warn(e);
      setMessage("Upload failed: " + (e.message || "error"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Button title="Pick & Upload Prescription" onPress={handleUpload} />
      {loading && <ActivityIndicator style={{ marginTop: 12 }} />}
      {message ? <Text style={{ marginTop: 12 }}>{message}</Text> : null}
      {ocrText ? (
        <>
          <Text style={{ marginTop: 12, fontWeight: "700" }}>OCR Text</Text>
          <Text>{ocrText}</Text>
        </>
      ) : null}
    </View>
  );
}
