import API from "./api";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { setAuthToken } from "./api";

export const login = async (email, password) => {
  const res = await API.post("/auth/login", { email, password });
  const { token } = res.data;
  if (token) {
    await AsyncStorage.setItem("token", token);
    setAuthToken(token);
  }
  return res.data;
};

export const register = async (name, email, password) => {
  const res = await API.post("/auth/register", { name, email, password });
  const { token } = res.data;
  if (token) {
    await AsyncStorage.setItem("token", token);
    setAuthToken(token);
  }
  return res.data;
};

export const logout = async () => {
  await AsyncStorage.removeItem("token");
  setAuthToken(null);
};
