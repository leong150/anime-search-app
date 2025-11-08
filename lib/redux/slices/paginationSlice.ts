/**
 * Redux slice for managing pagination state
 */

import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { PaginationStateRedux } from '@/types/anime';

const initialState: PaginationStateRedux = {
  currentPage: 1,
  totalPages: 1,
  itemsPerPage: 25,
  hasNextPage: false,
};

const paginationSlice = createSlice({
  name: 'pagination',
  initialState,
  reducers: {
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
    },
    setTotalPages: (state, action: PayloadAction<number>) => {
      state.totalPages = action.payload;
    },
    setHasNextPage: (state, action: PayloadAction<boolean>) => {
      state.hasNextPage = action.payload;
    },
    nextPage: (state) => {
      if (state.hasNextPage) {
        state.currentPage += 1;
      }
    },
    prevPage: (state) => {
      if (state.currentPage > 1) {
        state.currentPage -= 1;
      }
    },
    goToPage: (state, action: PayloadAction<number>) => {
      const page = action.payload;
      if (page >= 1 && page <= state.totalPages) {
        state.currentPage = page;
      }
    },
    resetPagination: () => initialState,
  },
});

export const {
  setCurrentPage,
  setTotalPages,
  setHasNextPage,
  nextPage,
  prevPage,
  goToPage,
  resetPagination,
} = paginationSlice.actions;

export default paginationSlice.reducer;
