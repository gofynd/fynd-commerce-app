// src/store/platform/platformSlice.ts
import { createSlice } from '@reduxjs/toolkit';
import { PlatformConfig } from '../platform/types';

interface PlatformState {
  config: PlatformConfig | null;
  loading: boolean;
  error: string | null;
}

const initialState: PlatformState = {
  config: null,
  loading: false,
  error: null,
};

const platformSlice = createSlice({
  name: 'platform',
  initialState,
  reducers: {
    fetchPlatformConfigStart(state) {
      state.loading = true;
      state.error = null;
    },
    fetchPlatformConfigSuccess(state, action) {
      state.loading = false;
      state.config = action.payload;
    },
    fetchPlatformConfigFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const {
  fetchPlatformConfigStart,
  fetchPlatformConfigSuccess,
  fetchPlatformConfigFailure,
} = platformSlice.actions;

export default platformSlice.reducer;
