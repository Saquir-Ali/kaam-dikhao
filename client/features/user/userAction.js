import { API } from "../../utils/apiRoutes";
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const getCurrentUser = createAsyncThunk('auth/getCurrentUser', async (_, { rejectWithValue }) => {
  try {
    const response = await axios.get(`${API.auth}/me`, {
      withCredentials: true,
    });
    return response.data; // returns just the user
  } catch (error) {
    return rejectWithValue('Failed to fetch user');
  }
});