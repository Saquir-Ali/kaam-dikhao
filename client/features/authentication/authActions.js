import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const loginUser = createAsyncThunk(
  "auth/login",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        "http://192.168.30.68:5000/api/auth/login",
        { email, password },
        { withCredentials: true }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Login failed");
    }
  }
);

export const registerUser = createAsyncThunk(
  "auth/register",
  async ({ username, email, password }, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        "http://192.168.30.68:5000/api/auth/signup",
        { username, email, password },
        { withCredentials: true }
      );
      return response.data;
    } catch (error) {
      console.log(error.response);
      return rejectWithValue(
        error.response?.data?.message || "Registration failed "
      );
    }
  }
);

export const checkLogin = createAsyncThunk(
  "auth/checkLogin",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        "http://192.168.30.68:5000/api/auth/me",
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
      await axios.get("http://192.168.30.68:5000/api/auth/logout", {
        withCredentials: true,
      });
      return true;
    } catch (error) {
      return rejectWithValue("Logout failed");
    }
  }
);
