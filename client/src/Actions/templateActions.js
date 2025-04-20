// src/actions/templateActions.js
import { createAsyncThunk } from "@reduxjs/toolkit";

// Thunk for fetching template by ID
export const fetchTemplateById = createAsyncThunk(
  "template/fetchById",
  async (id, thunkAPI) => {
    try {
      const res = await fetch(`http://localhost:5000/api/templates/${id}`);
      if (!res.ok) throw new Error("Failed to fetch template");
      const data = await res.json();
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);
