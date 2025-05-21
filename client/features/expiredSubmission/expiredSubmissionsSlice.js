import { createSlice } from '@reduxjs/toolkit';
import { getExpiredSubmissions } from './expiredSubmissionActions';
 // adjust path if needed

const initialState = {
  data: [],        // List of expired submissions
  loading: false,  // True while fetching
  error: null,     // Error message if failed
};

const expiredSubmissionsSlice = createSlice({
  name: 'expiredSubmissions',
  initialState,
  reducers: {
    clearExpiredError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getExpiredSubmissions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getExpiredSubmissions.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(getExpiredSubmissions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearExpiredError } = expiredSubmissionsSlice.actions;
export default expiredSubmissionsSlice.reducer;
