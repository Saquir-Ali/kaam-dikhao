import { createSlice } from "@reduxjs/toolkit";
import { getUserSubmissions, renewExpiredSubmission } from "./submissionActions";

const submissionSlice = createSlice({
  name: "submission",
  initialState: {
    userSubmissions: [],
    loading: false,
    error: null,
    renewalMessage: null,
  },
  reducers: {
    clearSubmissions: (state) => {
      state.userSubmissions = [];
      state.error = null;
      state.loading = false;
      state.renewalMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Submissions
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
      })
      // Renew Expired Submission
      .addCase(renewExpiredSubmission.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.renewalMessage = null;
      })
      .addCase(renewExpiredSubmission.fulfilled, (state, action) => {
        state.loading = false;
        state.renewalMessage = action.payload.message;
        // Optionally push the new submission to userSubmissions
        state.userSubmissions.push(action.payload.data);
      })
      .addCase(renewExpiredSubmission.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearSubmissions } = submissionSlice.actions;
export default submissionSlice.reducer;
