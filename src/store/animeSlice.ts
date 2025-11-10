import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';
import { Anime, JikanResponse, Pagination } from '../types/jikan';

const BASE_URL = 'https://api.jikan.moe/v4';

interface SearchParams {
  q: string;
  page: number;
  limit?: number;
}

export const searchAnime = createAsyncThunk(
  'anime/search',
  async ({ q, page, limit = 12 }: SearchParams, { signal }) => {
    const response = await axios.get<JikanResponse<Anime[]>>(`${BASE_URL}/anime`, {
      params: { q, page, limit, order_by: 'popularity', sort: 'asc', sfw: true },
      signal,
    });
    return response.data;
  }
);

export const getAnimeDetails = createAsyncThunk(
  'anime/getDetails',
  async (id: string) => {
    const response = await axios.get<{ data: Anime }>(`${BASE_URL}/anime/${id}/full`);
    return response.data.data;
  }
);

interface AnimeState {
  results: Anime[];
  pagination: Pagination | null;
  selectedAnime: Anime | null;
  loading: boolean;
  error: string | null;
  currentQuery: string;
  currentPage: number;
}

const initialState: AnimeState = {
  results: [],
  pagination: null,
  selectedAnime: null,
  loading: false,
  error: null,
  currentQuery: '',
  currentPage: 1,
};

const animeSlice = createSlice({
  name: 'anime',
  initialState,
  reducers: {
    setQuery: (state, action: PayloadAction<string>) => {
      state.currentQuery = action.payload;
      state.currentPage = 1;
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
    },
    clearSelectedAnime: (state) => {
      state.selectedAnime = null;
    }
  },
  extraReducers: (builder) => {
    builder.addCase(searchAnime.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(searchAnime.fulfilled, (state, action) => {
      state.loading = false;
      state.results = action.payload.data;
      state.pagination = action.payload.pagination;
    });
    builder.addCase(searchAnime.rejected, (state, action) => {
      if (action.error.name !== 'CanceledError' && action.error.name !== 'AbortError') {
         state.loading = false;
         state.error = action.error.message || 'Failed to fetch anime';
      }
    });
    builder.addCase(getAnimeDetails.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(getAnimeDetails.fulfilled, (state, action) => {
      state.loading = false;
      state.selectedAnime = action.payload;
    });
    builder.addCase(getAnimeDetails.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || 'Failed to load details';
    });
  },
});

export const { setQuery, setPage, clearSelectedAnime } = animeSlice.actions;
export default animeSlice.reducer;