import { API } from "../../utils/apiRoutes";
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// const API_BASE = "https://nextlyaerin-backend.onrender.com/api/templates";

export const getExpiredSubmissions = createAsyncThunk(
  "submissions/getExpired",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API.template}/expired`, {
        withCredentials: true, // if you're using cookies/session auth
      });
      return response.data; // array of expired submissions
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.error || "Failed to fetch expired submissions"
      );
    }
  }
);
