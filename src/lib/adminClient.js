// src/lib/adminClient.js
import axios from "axios";

const adminClient = axios.create({
  baseURL: "http://localhost:4003",
});

adminClient.interceptors.request.use((config) => {
  // read token from sessionStorage so closing tab clears it
  const token = sessionStorage.getItem("admin_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default adminClient;
