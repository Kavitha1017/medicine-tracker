import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

const API = axios.create({
  baseURL: "http://YOUR_BACKEND_IP:5000/api", // <<< change to your backend address
  timeout: 30000
});

// helper to set auth header
export const setAuthToken = (token) => {
  if (token) {
    API.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete API.defaults.headers.common["Authorization"];
  }
};

// clear
export const clearAuthToken = () => {
  delete API.defaults.headers.common["Authorization"];
};

// optional: when app starts, restore token to axios
(async () => {
  try {
    const t = await AsyncStorage.getItem("token");
    if (t) setAuthToken(t);
  } catch {}
})();

export default API;
