import React, { useState, useContext } from "react";
import { View, TextInput, Button, StyleSheet, Text, Image } from "react-native";
import { login } from "../services/authService";
import { AuthContext } from "../context/AuthContext"; // Fixed import path

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  
  // Safer context consumption with defaults
  const authContext = useContext(AuthContext);
  const { setToken = () => {} } = authContext || {};

  const handleLogin = async () => {
    try {
      setErr("");
      const res = await login(email, password);
      
      if (res?.token) {
        setToken(res.token); // Update context
      } else {
        setErr(res?.message || "Login failed");
      }
    } catch (e) {
      setErr(e.response?.data?.message || e.message || "An error occurred");
    }
  };

  return (
    <View style={styles.container}>
      <Image source={require("../assets/logo.png")} style={styles.logo} />
      <TextInput 
        placeholder="Email" 
        value={email} 
        onChangeText={setEmail} 
        style={styles.input} 
        keyboardType="email-address" 
        autoCapitalize="none" 
      />
      <TextInput 
        placeholder="Password" 
        value={password} 
        onChangeText={setPassword} 
        style={styles.input} 
        secureTextEntry 
      />
      {err ? <Text style={styles.err}>{err}</Text> : null}
      <Button title="Login" onPress={handleLogin} />
      <View style={{ height: 12 }} />
      <Button 
        title="Register" 
        onPress={() => navigation.navigate("Register")} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center" },
  input: { 
    borderWidth: 1, 
    borderColor: "#ccc", 
    padding: 10, 
    marginBottom: 12, 
    borderRadius: 6 
  },
  logo: { 
    width: 130, 
    height: 130, 
    alignSelf: "center", 
    marginBottom: 20, 
    resizeMode: "contain" 
  },
  err: { 
    color: "red", 
    marginBottom: 8,
    textAlign: "center"
  }
});