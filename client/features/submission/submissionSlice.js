import { createSlice } from "@reduxjs/toolkit";
import { getUserSubmissions } from "./submissionActions";

const submissionSlice = createSlice({
  name: "submission",
  initialState: {
    userSubmissions: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearSubmissions: (state) => {
      state.userSubmissions = [];
      state.error = null;
      state.loading = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getUserSubmissions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUserSubmissions.fulfilled, (state, action) => {
        state.loading = false;
        state.userSubmissions = action.payload;
      })
      .addCase(getUserSubmissions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearSubmissions } = submissionSlice.actions;
export default submissionSlice.reducer;
