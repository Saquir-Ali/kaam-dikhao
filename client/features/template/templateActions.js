// src/actions/templateActions.js
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_BASE = "https://nextlyaerin-backend.onrender.com/api/templates";

// Thunk for fetching template by ID
export const fetchTemplateById = createAsyncThunk(
  "template/fetchById",
  async (id, thunkAPI) => {
    try {
      const res = await fetch(`${API_BASE}/${id}`);
      if (!res.ok) throw new Error("Failed to fetch template");
      const data = await res.json();
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const fetchAllTemplate = createAsyncThunk(
  "template/allTemplate",
  async (_, thunkAPI) => {
    try {
      const res = await axios.get(`${API_BASE}`);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const fetchTemplateBySlug = createAsyncThunk(
  "template/fetchBySlug",
  async (slug, thunkAPI) => {
    try {
      const res = await fetch(`${API_BASE}/u/${slug}`);
      const data = await res.json();

      if(!res.ok){
          return thunkAPI.rejectWithValue({
          error: data.error || "Unknown error",
          template: data.template || null
        });
      }
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue({ error: error.message, template: null });
    }
  }
);
