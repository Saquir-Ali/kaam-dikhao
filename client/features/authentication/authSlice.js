import { createSlice } from '@reduxjs/toolkit';
import {
  checkLogin,
  loginUser,
  logoutUser,
  forgotPassword,
  resetPassword,
  requestVerificationCode,
  verifyEmailCode,
} from './authActions';

const initialState = {
  user: null,
  token: null,
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed' | 'awaiting_verification' | 'authenticated' | 'unauthenticated'
  error: null,
  message: null,
  verificationEmail: null,
  isAwaitingVerification: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.status = 'idle';
      state.error = null;
      state.message = null;
      state.verificationEmail = null;
      state.isAwaitingVerification = false;
    },
    clearMessages: (state) => {
      state.error = null;
      state.message = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // 🔐 Login
      .addCase(loginUser.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })

      .addCase(requestVerificationCode.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(requestVerificationCode.fulfilled, (state, action) => {
        state.status = 'awaiting_verification';
        state.verificationEmail = action.payload.email;
        state.isAwaitingVerification = true;
        state.error = null;
      })
      .addCase(requestVerificationCode.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })

      // Step 2 - Verify Code
      .addCase(verifyEmailCode.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(verifyEmailCode.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAwaitingVerification = false;
        state.verificationEmail = null;
        state.error = null;
      })
      .addCase(verifyEmailCode.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })

      // 🔍 Check Login
      .addCase(checkLogin.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(checkLogin.fulfilled, (state, action) => {
        state.status = 'authenticated';
        state.user = action.payload.user;
        state.error = null;
      })
      .addCase(checkLogin.rejected, (state) => {
        state.status = 'unauthenticated';
        state.user = null;
      })

      // 🚪 Logout
      .addCase(logoutUser.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.status = 'succeeded';
        state.user = null;
        state.token = null;
        state.error = null;
        state.message = null;
        state.verificationEmail = null;
        state.isAwaitingVerification = false;
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })

      // 📧 Forgot Password
      .addCase(forgotPassword.pending, (state) => {
        state.status = 'loading';
        state.error = null;
        state.message = null;
      })
      .addCase(forgotPassword.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.message = action.payload.message || 'Reset email sent';
      })
      .addCase(forgotPassword.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })

      // 🔒 Reset Password
      .addCase(resetPassword.pending, (state) => {
        state.status = 'loading';
        state.error = null;
        state.message = null;
      })
      .addCase(resetPassword.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.message = action.payload.message || 'Password reset successful';
      })
      .addCase(resetPassword.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  },
});

export const { logout, clearMessages } = authSlice.actions;
export default authSlice.reducer;
