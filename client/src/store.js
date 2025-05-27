// src/store.js
import { configureStore } from '@reduxjs/toolkit';
import templateReducer from '../features/template/templateSlice'
import formReducer from '../features/form/formSlice'
import authReducer from '../features/authentication/authSlice'
import userReducer from '../features/user/userSlice'
import paymentReducer from '../features/payment/paymentSlice'
import submissionReducer from '../features/submission/submissionSlice'
import expiredSubmissionsReducer from '../features/expiredSubmission/expiredSubmissionsSlice'
import feedbackReducer from '../features/feedback/feedbackSlice'
import statsReducer from '../features/stats/statsSlice'

const store = configureStore({
  reducer: {
    template: templateReducer,
    form: formReducer,
    auth: authReducer,
    user: userReducer,
    payment: paymentReducer,
    submission: submissionReducer,
    expiredSubmissions: expiredSubmissionsReducer,
    feedback: feedbackReducer,
    stats: statsReducer,
  },
});

export default store;
