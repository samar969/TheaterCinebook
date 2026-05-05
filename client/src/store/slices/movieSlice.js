import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'http://localhost:5005/api/movies';

export const fetchMovies = createAsyncThunk('movie/fetchAll', async (_, thunkAPI) => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response.data.message);
  }
});

export const fetchMovieDetails = createAsyncThunk('movie/fetchDetails', async (id, thunkAPI) => {
  try {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response.data.message);
  }
});

const movieSlice = createSlice({
  name: 'movie',
  initialState: {
    movies: [],
    selectedMovie: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovies.pending, (state) => { state.loading = true; })
      .addCase(fetchMovies.fulfilled, (state, action) => { state.loading = false; state.movies = action.payload; })
      .addCase(fetchMovies.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(fetchMovieDetails.pending, (state) => { state.loading = true; })
      .addCase(fetchMovieDetails.fulfilled, (state, action) => { state.loading = false; state.selectedMovie = action.payload; })
      .addCase(fetchMovieDetails.rejected, (state, action) => { state.loading = false; state.error = action.payload; });
  },
});

export default movieSlice.reducer;
