/**
 * Redux slice for managing anime list and details state
 */

import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import type { AnimeState, AnimeListItem, Anime, Character, AnimeRecommendation, Filters } from '@/types/anime';
import {
  fetchAnimeList as apiFetchAnimeList,
  fetchAnimeDetails as apiFetchAnimeDetails,
  fetchAnimeCharacters as apiFetchAnimeCharacters,
  fetchAnimeRecommendations as apiFetchAnimeRecommendations,
} from '@/lib/api/jikan';
import { setTotalPages, setHasNextPage } from './paginationSlice';

const initialState: AnimeState = {
  list: {
    items: [],
    loading: false,
    error: null,
  },
  details: {
    data: null,
    characters: [],
    recommendations: [],
    loading: false,
    error: null,
  },
};

/**
 * Async thunk to fetch anime list with filters
 */
export const fetchAnimeList = createAsyncThunk(
  'anime/fetchList',
  async (
    { filters, page }: { filters: Partial<Filters>; page: number },
    { dispatch }
  ) => {
    const response = await apiFetchAnimeList(filters, page);
    
    // Update pagination state
    dispatch(setTotalPages(response.pagination.last_visible_page));
    dispatch(setHasNextPage(response.pagination.has_next_page));
    
    return response.data;
  }
);

/**
 * Async thunk to fetch anime details
 */
export const fetchAnimeDetails = createAsyncThunk(
  'anime/fetchDetails',
  async (id: number) => {
    const anime = await apiFetchAnimeDetails(id);
    return anime;
  }
);

/**
 * Async thunk to fetch anime characters
 */
export const fetchCharacters = createAsyncThunk(
  'anime/fetchCharacters',
  async (id: number) => {
    const characters = await apiFetchAnimeCharacters(id);
    return characters;
  }
);

/**
 * Async thunk to fetch anime recommendations
 */
export const fetchRecommendations = createAsyncThunk(
  'anime/fetchRecommendations',
  async (id: number) => {
    const recommendations = await apiFetchAnimeRecommendations(id);
    return recommendations;
  }
);

/**
 * Async thunk to fetch all anime details data at once
 */
export const fetchAllAnimeDetails = createAsyncThunk(
  'anime/fetchAllDetails',
  async (id: number, { dispatch }) => {
    const [anime, characters, recommendations] = await Promise.allSettled([
      dispatch(fetchAnimeDetails(id)).unwrap(),
      dispatch(fetchCharacters(id)).unwrap(),
      dispatch(fetchRecommendations(id)).unwrap(),
    ]);
    
    return {
      anime: anime.status === 'fulfilled' ? anime.value : null,
      characters: characters.status === 'fulfilled' ? characters.value : [],
      recommendations: recommendations.status === 'fulfilled' ? recommendations.value : [],
    };
  }
);

const animeSlice = createSlice({
  name: 'anime',
  initialState,
  reducers: {
    clearAnimeList: (state) => {
      state.list.items = [];
      state.list.error = null;
    },
    clearAnimeDetails: (state) => {
      state.details.data = null;
      state.details.characters = [];
      state.details.recommendations = [];
      state.details.error = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch anime list
    builder.addCase(fetchAnimeList.pending, (state) => {
      state.list.loading = true;
      state.list.error = null;
    });
    builder.addCase(fetchAnimeList.fulfilled, (state, action: PayloadAction<AnimeListItem[]>) => {
      state.list.loading = false;
      state.list.items = action.payload;
      state.list.error = null;
    });
    builder.addCase(fetchAnimeList.rejected, (state, action) => {
      state.list.loading = false;
      state.list.error = action.error.message || 'Failed to fetch anime list';
    });
    
    // Fetch anime details
    builder.addCase(fetchAnimeDetails.pending, (state) => {
      state.details.loading = true;
      state.details.error = null;
    });
    builder.addCase(fetchAnimeDetails.fulfilled, (state, action: PayloadAction<Anime>) => {
      state.details.loading = false;
      state.details.data = action.payload;
    });
    builder.addCase(fetchAnimeDetails.rejected, (state, action) => {
      state.details.loading = false;
      state.details.error = action.error.message || 'Failed to fetch anime details';
    });
    
    // Fetch characters
    builder.addCase(fetchCharacters.fulfilled, (state, action: PayloadAction<Character[]>) => {
      state.details.characters = action.payload;
    });
    
    // Fetch recommendations
    builder.addCase(fetchRecommendations.fulfilled, (state, action: PayloadAction<AnimeRecommendation[]>) => {
      state.details.recommendations = action.payload;
    });
    
    // Fetch all details
    builder.addCase(fetchAllAnimeDetails.pending, (state) => {
      state.details.loading = true;
      state.details.error = null;
    });
    builder.addCase(fetchAllAnimeDetails.fulfilled, (state) => {
      state.details.loading = false;
    });
    builder.addCase(fetchAllAnimeDetails.rejected, (state, action) => {
      state.details.loading = false;
      state.details.error = action.error.message || 'Failed to fetch anime details';
    });
  },
});

export const { clearAnimeList, clearAnimeDetails } = animeSlice.actions;

export default animeSlice.reducer;
