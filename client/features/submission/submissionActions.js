import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_BASE = "http://localhost:5000/api/templates";
export const getUserSubmissions = createAsyncThunk(
  'submission/getUserSubmissions',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_BASE}/submited`, {
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch user submissions');
    }
  }
);

export const renewExpiredSubmission = createAsyncThunk(
  "submission/renewExpiredSubmission",
  async (expiredSubmissionId, thunkAPI) => {
    try {
      const response = await axios.patch(
        `${API_BASE}/submissions/${expiredSubmissionId}/renew`,null,
        {
          withCredentials: true, // Passed correctly here as config
        }
      );
      return response.data; // includes { message, data: newSubmission }
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to renew submission"
      );
    }
  }
);
