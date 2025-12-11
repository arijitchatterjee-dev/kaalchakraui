// src/api/httpClient.js
import axios from "axios";
import { ADMIN_API_BASE_URL } from "./config";

// Ek shared axios instance bana rahe
const httpClient = axios.create({
  baseURL: ADMIN_API_BASE_URL,
  timeout: 10000, // 10s — optional
});

// Request interceptor: token add karo agar present ho
httpClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("admin_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: yahan generic error handling / logging kar sakte ho
httpClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Complex cases: 401 → logout, etc. Abhi console log enough
    console.error("[httpClient] API error:", {
      url: error.config?.url,
      status: error.response?.status,
      data: error.response?.data,
    });
    return Promise.reject(error);
  }
);

export default httpClient;
