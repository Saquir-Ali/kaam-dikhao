// src/store.js
import { configureStore } from '@reduxjs/toolkit';
import templateReducer from '../src/Reducers/templateSlice'
import formReducer from '../src/Reducers/formSlice'
import authReducer from '../src/Reducers/authSlice'
const store = configureStore({
  reducer: {
    template: templateReducer,
    form: formReducer,
    auth :authReducer
  },
});

export default store;
