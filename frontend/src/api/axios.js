import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

export function getStoredToken() {
  return (
    localStorage.getItem("token") || sessionStorage.getItem("token") || null
  );
}

export function storeAuthToken(token, persist = true) {
  if (persist) {
    sessionStorage.removeItem("token");
    localStorage.setItem("token", token);
  } else {
    localStorage.removeItem("token");
    sessionStorage.setItem("token", token);
  }
}

export function clearStoredToken() {
  localStorage.removeItem("token");
  sessionStorage.removeItem("token");
}

const api = axios.create({
  baseURL: API_URL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = getStoredToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
