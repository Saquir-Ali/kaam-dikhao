import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const getCurrentUser = createAsyncThunk('auth/getCurrentUser', async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get('http://localhost:5000/api/user/me', {
        withCredentials: true,
      });
      return response.data; // should include purchasedTemplates if populated
    } catch (error) {
      return rejectWithValue('Failed to fetch user');
    }
});