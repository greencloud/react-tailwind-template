import { http } from "../api/http";
import { setToken, clearToken } from "../lib/jwt";

export async function login(payload) {
  const res = await http.post("/auth/login", payload);
  setToken(res.data.token);
  return res.data;
}

export function logout() {
  clearToken();
}
