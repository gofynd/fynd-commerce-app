// src/store/index.ts
import { configureStore } from '@reduxjs/toolkit';
import platformReducer from './platform/platformSlice';

export const store = configureStore({
  reducer: {
    platform: platformReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
