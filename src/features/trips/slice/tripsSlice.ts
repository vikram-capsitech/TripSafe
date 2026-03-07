import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

import { tripsApi } from '@features/trips/api';
import type { Trip } from '@features/trips/types';

interface TripsState {
  trips: Trip[];
  activeTrip: Trip | null;
  loading: boolean;
  error: string | null;
}

const initialState: TripsState = {
  trips: [],
  activeTrip: null,
  loading: false,
  error: null,
};

export const fetchTrips = createAsyncThunk('trips/fetchAll', async (_, { rejectWithValue }) => {
  try {
    return await tripsApi.getTrips();
  } catch (error: unknown) {
    return rejectWithValue(error instanceof Error ? error.message : 'Failed to load trips');
  }
});

export const fetchTripById = createAsyncThunk(
  'trips/fetchById',
  async (id: string, { rejectWithValue }) => {
    try {
      return await tripsApi.getTripById(id);
    } catch (error: unknown) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to load trip');
    }
  },
);

const tripsSlice = createSlice({
  name: 'trips',
  initialState,
  reducers: {
    setActiveTrip: (state, action: PayloadAction<Trip | null>) => {
      state.activeTrip = action.payload;
    },
    clearTripsError: state => {
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchTrips.pending, state => { state.loading = true; state.error = null; })
      .addCase(fetchTrips.fulfilled, (state, action) => { state.loading = false; state.trips = action.payload; })
      .addCase(fetchTrips.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; })
      .addCase(fetchTripById.pending, state => { state.loading = true; })
      .addCase(fetchTripById.fulfilled, (state, action) => { state.loading = false; state.activeTrip = action.payload; })
      .addCase(fetchTripById.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; });
  },
});

export const { setActiveTrip, clearTripsError } = tripsSlice.actions;
export default tripsSlice.reducer;
