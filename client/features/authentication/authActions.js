import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// const API_BASE = "https://nextlyaerin-backend.onrender.com/api/auth";
const API_BASE = "http://localhost:5000/api/auth";
export const loginUser = createAsyncThunk(
  "auth/login",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${API_BASE}/login`,
        { email, password },
        { withCredentials: true }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Login failed");
    }
  }
);

export const requestVerificationCode = createAsyncThunk(
  "auth/requestVerificationCode",
  async ({ username, email, password }, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${API_BASE}/signup`,
        { username, email, password },
        { withCredentials: true }
      );
      return { email };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Verification code request failed"
      );
    }
  }
);

export const verifyEmailCode = createAsyncThunk(
  "auth/verifyEmailCode",
  async ({ email, code }, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_BASE}/verify-code`, {
        email,
        code,
      }, { withCredentials: true });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Code verification failed"
      );
    }
  }
);

export const checkLogin = createAsyncThunk(
  "auth/checkLogin",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${API_BASE}/me`,
        {
          withCredentials: true,
        }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue("Login check failed");
    }
  }
);

export const logoutUser = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_BASE}/logout`, {
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.message || "Logout failed"
      );
    }
  }
);

// API Base URL

// Existing login, register, checkLogin, logout actions...
export const forgotPassword = createAsyncThunk(
  "auth/forgotPassword",
  async ({ email }, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_BASE}/forgot-password`, { email });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Password reset request failed"
      );
    }
  }
);

// 🔒 Reset Password
export const resetPassword = createAsyncThunk(
  "auth/resetPassword",
  async ({ token, password }, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${API_BASE}/reset-password/${token}`,
        { password }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Password reset failed"
      );
    }
  }
);