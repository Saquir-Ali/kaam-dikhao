import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const getUserSubmissions = createAsyncThunk(
  'submission/getUserSubmissions',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get('http://localhost:5000/api/templates/submited', {
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch user submissions');
    }
  }
);
