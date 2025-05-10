// src/Actions/formActions.js
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_BASE = "http://localhost:5000/api/templates";

export const submitForm = createAsyncThunk(
  "form/submit",
  async ({ templateId, formData }, { rejectWithValue }) => {
    try {
      const dataToSubmit = new FormData();

      for (const key in formData) {
        const value = formData[key];
        if (value instanceof File || value instanceof Blob) {
          dataToSubmit.append(key, value);
        } else if (Array.isArray(value) || typeof value === "object") {
          // Convert arrays and objects (like social, projects) to JSON strings
          dataToSubmit.append(key, JSON.stringify(value));
        } else {
          dataToSubmit.append(key, value);
        }
      }

      const response = await axios.post(
        `${API_BASE}/${templateId}/submit`,
        dataToSubmit,
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );
      return response.data;
    } catch (error) {
      const errorMsg =
        error.response?.data?.message ||
        error.response?.data?.errors[0] ||
        "Form submission failed";
      return rejectWithValue({ message: errorMsg });
    }
  }
);
