import { createSlice } from "@reduxjs/toolkit";
import { sendContactMessage } from "./contactActions";

const initialState = {
  status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
  message: null
};

const contactSlice = createSlice({
  name: "contact",
  initialState,
  reducers: {
    clearContactStatus: (state) => {
      state.status = "idle";
      state.error = null;
      state.message = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendContactMessage.pending, (state) => {
        state.status = "loading";
        state.error = null;
        state.message = null;
      })
      .addCase(sendContactMessage.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.message = action.payload.message || "Message sent successfully!";
      })
      .addCase(sendContactMessage.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  }
});

export const { clearContactStatus } = contactSlice.actions;
export default contactSlice.reducer;
