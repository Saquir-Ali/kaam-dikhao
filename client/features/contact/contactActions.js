import { API } from "../../utils/apiRoutes";
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";



export const sendContactMessage = createAsyncThunk(
  "contact/sendContactMessage",
  async ({ name, email, message }, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        API.contact,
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
