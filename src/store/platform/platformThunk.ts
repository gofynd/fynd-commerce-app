// src/store/platform/platformThunk.ts
import { AppDispatch } from '../index';
import {
  fetchPlatformConfigStart,
  fetchPlatformConfigSuccess,
  fetchPlatformConfigFailure,
} from './platformSlice';
import { PLATFORM_CONFIG_QUERY } from '../platform/query';    
import { client } from '../../api/graphqlClientInstance';

export const fetchPlatformConfigThunk = (name: string, cookies = {}) => async (dispatch: AppDispatch) => {
  dispatch(fetchPlatformConfigStart());
  try {

    const data = await client.fetchPlatformConfig(PLATFORM_CONFIG_QUERY, name, cookies);
    dispatch(fetchPlatformConfigSuccess(data));    
  } catch (error) {
    dispatch(fetchPlatformConfigFailure(error.message));
  }
};
