// src/reducers/templateSlice.js
import { createSlice } from "@reduxjs/toolkit";
import { fetchAllTemplate, fetchTemplateById } from "../Actions/templateActions";

const templateSlice = createSlice({
  name: "template",
  initialState: {
    data: [],
    loading: false,
    error: null,
  },
  reducers: {}, // in case you add local actions later
  extraReducers: (builder) => {
    builder
      .addCase(fetchTemplateById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTemplateById.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchTemplateById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchAllTemplate.pending, (state) => {
        state.loading = true,
        state.error = null
      })
      .addCase(fetchAllTemplate.fulfilled,(state,action)=>{
        state.loading=false;
        state.data=action.payload;
      })
      .addCase(fetchAllTemplate.rejected,(state,action)=>{
        state.loading=false;
        state.error=action.payload;
      })
  },
});

export default templateSlice.reducer;
