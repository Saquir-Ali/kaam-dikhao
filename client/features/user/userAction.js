import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_BASE = "https://nextlyaerin-backend.onrender.com/api/user"
export const getCurrentUser = createAsyncThunk('auth/getCurrentUser', async (_, { rejectWithValue }) => {
  try {
    const response = await axios.get(`${API_BASE}/me`, {
      withCredentials: true,
    });
    return response.data; // returns just the user
  } catch (error) {
    return rejectWithValue('Failed to fetch user');
  }
});