import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const CONTACT_API = "https://nextlyaerin-backend.onrender.com/api/contact";

export const sendContactMessage = createAsyncThunk(
  "contact/sendContactMessage",
  async ({ name, email, message }, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        CONTACT_API,
        { name, email, message },
        { withCredentials: true }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.error || "Failed to send message"
      );
    }
  }
);
