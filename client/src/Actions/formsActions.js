// src/Actions/formActions.js
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const submitForm = createAsyncThunk(
  "form/submit",
  async ({ templateId, formData }, { rejectWithValue }) => {
    try {
      const dataToSubmit = new FormData();

      for (const key in formData) {
        const value = formData[key];
        if (Array.isArray(value)) {
          value.forEach((item) => dataToSubmit.append(key, item));
        } else {
          dataToSubmit.append(key, value);
        }
      }

      const response = await axios.post(
        `http://localhost:5000/api/templates/${templateId}/submit`,
        dataToSubmit,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true 
        },
      );
      return response.data;
    } catch (error) {
      const errorMsg =
        error.response?.data?.message || "Form submission failed";
      return rejectWithValue({ message: errorMsg });
    }
  }
);
