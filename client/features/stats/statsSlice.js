import { createSlice } from "@reduxjs/toolkit";
import { fetchSiteStats } from "./statsActions";

const initialState = {
  loading: false,
  error: null,
  siteStats: {
    totalUsers: 0,
    averageRating: 0,
    satisfactionRate: 0,
    feedbackCount: 0,
  },
};

const statsSlice = createSlice({
  name: "stats",
  initialState,
  reducers: {
    clearStatsState: (state) => {
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSiteStats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSiteStats.fulfilled, (state, action) => {
        state.loading = false;
        state.siteStats = action.payload || state.siteStats;
      })
      .addCase(fetchSiteStats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch stats";
      });
  },
});

export const { clearStatsState } = statsSlice.actions;
export default statsSlice.reducer;
