import React from "react";
import { Modal, View, Text, Button, StyleSheet } from "react-native";

export default function NotificationModal({ visible, onClose, title, message }) {
  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.center}>
        <View style={styles.box}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.msg}>{message}</Text>
          <Button title="Close" onPress={onClose} />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, backgroundColor: "rgba(0,0,0,0.4)", justifyContent: "center", alignItems: "center" },
  box: { width: "85%", padding: 20, backgroundColor: "#fff", borderRadius: 8 },
  title: { fontSize: 18, fontWeight: "700", marginBottom: 8 },
  msg: { marginBottom: 12 }
});
