// src/redux/actions/paymentActions.js
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_BASE = "https://nextlyaerin-backend.onrender.com/api/payment";

export const createRazorpayOrder = createAsyncThunk(
  "payment/createOrder",
  async ({ amount, templateId , planDuration}, thunkAPI) => {
    try {
      const response = await axios.post(`${API_BASE}/create-order`, {
        amount,
        templateId,
        planDuration
      }, {withCredentials: true,});
      return response.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const verifyRazorpayPayment = createAsyncThunk(
  "payment/verifyPayment",
  async (paymentData, thunkAPI) => {
    try {
     console.log(paymentData)
      const response = await axios.post(`${API_BASE}/verify-payment`, paymentData , {withCredentials: true,});
      return response.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  }
);


