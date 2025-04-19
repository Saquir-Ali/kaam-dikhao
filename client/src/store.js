// src/store.js
import { configureStore } from '@reduxjs/toolkit';
import templateReducer from '../src/Reducers/templateSlice'
const store = configureStore({
  reducer: {
    template: templateReducer,
  },
});

export default store;
