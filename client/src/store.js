// src/store.js
import { configureStore } from '@reduxjs/toolkit';
import templateReducer from '../src/Reducers/templateSlice'
import formReducer from '../src/Reducers/formSlice'
import authReducer from '../src/Reducers/authSlice'
import userReducer from '../src/Reducers/userSlice'
import paymentReducer from '../src/Reducers/paymentSlice'
import submissionReducer from '../features/submission/submissionSlice'
const store = configureStore({
  reducer: {
    template: templateReducer,
    form: formReducer,
    auth :authReducer,
    user :userReducer,
    payment:paymentReducer,
    submission: submissionReducer,
  },
});

export default store;
