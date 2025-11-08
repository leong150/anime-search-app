/**
 * Redux store configuration
 */

import { configureStore } from '@reduxjs/toolkit';
import filtersReducer from './slices/filtersSlice';
import paginationReducer from './slices/paginationSlice';
import animeReducer from './slices/animeSlice';

export const makeStore = () => {
  return configureStore({
    reducer: {
      filters: filtersReducer,
      pagination: paginationReducer,
      anime: animeReducer,
    },
  });
};

// Infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>;
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
