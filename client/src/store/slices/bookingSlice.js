import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const SHOWS_URL = 'http://localhost:5005/api/shows';
const BOOKINGS_URL = 'http://localhost:5005/api/bookings';

export const fetchShows = createAsyncThunk('booking/fetchShows', async (movieId, thunkAPI) => {
  try {
    const response = await axios.get(`${SHOWS_URL}?movie=${movieId}`);
    return response.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response.data.message);
  }
});

export const createBooking = createAsyncThunk('booking/create', async (bookingData, thunkAPI) => {
  try {
    const { auth } = thunkAPI.getState();
    const config = { headers: { Authorization: `Bearer ${auth.user.token}` } };
    const response = await axios.post(BOOKINGS_URL, bookingData, config);
    return response.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response.data.message);
  }
});

const bookingSlice = createSlice({
  name: 'booking',
  initialState: {
    shows: [],
    currentShow: null,
    selectedSeats: [],
    loading: false,
    error: null,
  },
  reducers: {
    setSelectedShow: (state, action) => { state.currentShow = action.payload; },
    toggleSeat: (state, action) => {
      const seat = action.payload;
      if (state.selectedSeats.includes(seat)) {
        state.selectedSeats = state.selectedSeats.filter(s => s !== seat);
      } else {
        state.selectedSeats.push(seat);
      }
    },
    clearBooking: (state) => { state.selectedSeats = []; state.currentShow = null; }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchShows.pending, (state) => { state.loading = true; })
      .addCase(fetchShows.fulfilled, (state, action) => { state.loading = false; state.shows = action.payload; })
      .addCase(fetchShows.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(createBooking.pending, (state) => { state.loading = true; })
      .addCase(createBooking.fulfilled, (state) => { state.loading = false; state.selectedSeats = []; })
      .addCase(createBooking.rejected, (state, action) => { state.loading = false; state.error = action.payload; });
  },
});

export const { setSelectedShow, toggleSeat, clearBooking } = bookingSlice.actions;
export default bookingSlice.reducer;
