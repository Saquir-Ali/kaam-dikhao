import { createSlice } from "@reduxjs/toolkit";
import { submitFeedback} from "./feedbackActions";

const initialState = {
  loading: false,
  error: null,
  submitSuccessMessage: null,
  siteStats: {
    totalUsers: 0,
    averageRating: 0,
    satisfactionRate: 0,
    feedbackCount: 0,
  },
};

const feedbackSlice = createSlice({
  name: "feedback",
  initialState,
  reducers: {
    clearFeedbackState: (state) => {
      state.loading = false;
      state.error = null;
      state.submitSuccessMessage = null;
    },
  },
  extraReducers: (builder) => {
    // Submit feedback
    builder
      .addCase(submitFeedback.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.submitSuccessMessage = null;
      })
      .addCase(submitFeedback.fulfilled, (state, action) => {
        state.loading = false;
        state.submitSuccessMessage = action.payload.message || "Feedback submitted successfully";
      })
      .addCase(submitFeedback.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to submit feedback";
      });
  },
});

export const { clearFeedbackState } = feedbackSlice.actions;
export default feedbackSlice.reducer;
