// src/api/gatewayClient.js
import axios from "axios";
import { GATEWAY_API_BASE_URL } from "./config";

// Simple axios instance for gateway (no auth interceptor)
const gatewayClient = axios.create({
  baseURL: GATEWAY_API_BASE_URL,
  timeout: 10000,
});

export default gatewayClient;
