// src/redux/actions/paymentActions.js
import { API } from "../../utils/apiRoutes";
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";


export const createRazorpayOrder = createAsyncThunk(
  "payment/createOrder",
  async ({ amount, templateId , planDuration}, thunkAPI) => {
    try {
      const response = await axios.post(`${API.payment}/create-order`, {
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
      const response = await axios.post(`${API.payment}/verify-payment`, paymentData , {withCredentials: true,});
      return response.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  }
);


