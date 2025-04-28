// src/reducers/formSlice.js
import { createSlice } from "@reduxjs/toolkit";
import { submitForm } from "../../features/form/formsActions";

const formSlice = createSlice({
  name: "form",
  initialState: {
    loading: false,
    error: null,
    uri: null,
  },
  reducers: {
    clearFormState: (state) => {
      state.loading = false;
      state.error = null;
      state.uri = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitForm.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.uri = null;
      })
      .addCase(submitForm.fulfilled, (state, action) => {
        state.loading = false;
        state.uri = action.payload.uri || action.payload;
      })
      .addCase(submitForm.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearFormState } = formSlice.actions;
export default formSlice.reducer;
