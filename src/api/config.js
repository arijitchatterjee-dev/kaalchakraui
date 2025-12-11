// src/api/config.js

// Base URL admin-service ka (from Vite env)
export const ADMIN_API_BASE_URL =
  import.meta.env.VITE_ADMIN_API_BASE_URL;

export const GATEWAY_API_BASE_URL =
  import.meta.env.VITE_GATEWAY_API_BASE_URL;  
// App name etc. bhi yahi se aa sakta
export const APP_NAME = import.meta.env.VITE_APP_NAME || "Admin Panel";
