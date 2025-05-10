// src/actions/templateActions.js
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Thunk for fetching template by ID
export const fetchTemplateById = createAsyncThunk(
  "template/fetchById",
  async (id, thunkAPI) => {
    try {
      const res = await fetch(`http://192.168.127.68:5000/api/templates/${id}`);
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
      const res = await axios.get(`http://192.168.127.68:5000/api/templates`);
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
      const res = await fetch(
        `http://192.168.127.68:5000/api/templates/u/${slug}`
      );
      const json = await res.json();
      return json;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);
