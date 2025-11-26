import { createSlice } from "@reduxjs/toolkit";
import { getToken } from "../lib/jwt";

const authSlice = createSlice({
  name: "auth",
  initialState: { isAuthenticated: !!getToken() },
  reducers: {
    setAuth(state) {
      state.isAuthenticated = true;
    },
    clearAuth(state) {
      state.isAuthenticated = false;
    },
  },
});

export const { setAuth, clearAuth } = authSlice.actions;
export default authSlice.reducer;
