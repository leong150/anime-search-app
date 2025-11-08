/**
 * Redux slice for managing filters state
 */

import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { FiltersState, AnimeType, AnimeStatus, AnimeRating, SortOption, SortOrder } from '@/types/anime';

const initialState: FiltersState = {
  search: '',
  genres: [],
  type: null,
  status: null,
  rating: null,
  yearFrom: null,
  yearTo: null,
  sort: 'popularity',
  order: 'desc',
};

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
    },
    setGenres: (state, action: PayloadAction<number[]>) => {
      state.genres = action.payload;
    },
    toggleGenre: (state, action: PayloadAction<number>) => {
      const genreId = action.payload;
      const index = state.genres.indexOf(genreId);
      if (index === -1) {
        state.genres.push(genreId);
      } else {
        state.genres.splice(index, 1);
      }
    },
    setType: (state, action: PayloadAction<AnimeType | null>) => {
      state.type = action.payload;
    },
    setStatus: (state, action: PayloadAction<AnimeStatus | null>) => {
      state.status = action.payload;
    },
    setRating: (state, action: PayloadAction<AnimeRating | null>) => {
      state.rating = action.payload;
    },
    setYearFrom: (state, action: PayloadAction<number | null>) => {
      state.yearFrom = action.payload;
    },
    setYearTo: (state, action: PayloadAction<number | null>) => {
      state.yearTo = action.payload;
    },
    setSort: (state, action: PayloadAction<SortOption>) => {
      state.sort = action.payload;
    },
    setOrder: (state, action: PayloadAction<SortOrder>) => {
      state.order = action.payload;
    },
    resetFilters: () => initialState,
  },
});

export const {
  setSearch,
  setGenres,
  toggleGenre,
  setType,
  setStatus,
  setRating,
  setYearFrom,
  setYearTo,
  setSort,
  setOrder,
  resetFilters,
} = filtersSlice.actions;

export default filtersSlice.reducer;
