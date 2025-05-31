import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_BASE = "https://nextlyaerin-backend.onrender.com/api/feedback";

// Submit feedback
export const submitFeedback = createAsyncThunk(
  "feedback/submit",
  async ({ rating, isSatisfied, comment }, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        API_BASE,
        { rating, isSatisfied, comment },
        { withCredentials: true }
      );
      return response.data;
    } catch (error) {
      const errorMsg =
        error.response?.data?.message ||
        error.response?.data?.errors?.[0] ||
        "Feedback submission failed";
      return rejectWithValue(errorMsg);
    }
  }
);
