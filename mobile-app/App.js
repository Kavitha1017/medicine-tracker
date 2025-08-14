import React, { useEffect, useState, useMemo } from "react";
import { ActivityIndicator, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import AppNavigator from "./navigation/AppNavigator";
import { setAuthToken, clearAuthToken } from "./services/api";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AuthContext } from "./context/AuthContext";

export default function App() {
  const [token, setTokenState] = useState(null);
  const [loading, setLoading] = useState(true);

  // Memoize context value to prevent unnecessary re-renders
  const authContextValue = useMemo(() => ({
    token,
    setToken: async (t) => {
      setTokenState(t);
      if (t) {
        setAuthToken(t);
        await AsyncStorage.setItem("token", t);
      } else {
        clearAuthToken();
        await AsyncStorage.removeItem("token");
      }
    },
    logout: async () => {
      setTokenState(null);
      clearAuthToken();
      await AsyncStorage.removeItem("token");
    }
  }), [token]);

  useEffect(() => {
    const initApp = async () => {
      try {
        const t = await AsyncStorage.getItem("token");
        if (t) {
          setAuthToken(t);
          setTokenState(t);
        }
      } catch (e) {
        console.warn("Token restore error", e);
      } finally {
        setLoading(false);
      }
    };
    initApp();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <AuthContext.Provider value={authContextValue}>
      <NavigationContainer>
        <AppNavigator isLoggedIn={!!token} />
      </NavigationContainer>
    </AuthContext.Provider>
  );
}