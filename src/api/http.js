import axios from "axios";
import { API_URL } from "../constants/API";
import { getToken } from "../lib/jwt";

export const http = axios.create({
  baseURL: API_URL,
});

// Attach token automatically
http.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
