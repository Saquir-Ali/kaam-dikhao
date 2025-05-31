import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_BASE = "https://nextlyaerin-backend.onrender.com/api/stats";

export const fetchSiteStats = createAsyncThunk(
  "stats/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(API_BASE);
      return response.data;
    } catch (error) {
      const errorMsg =
        error.response?.data?.message || "Failed to fetch stats";
      return rejectWithValue(errorMsg);
    }
  }
);
