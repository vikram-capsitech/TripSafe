import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import { safetyApi } from '@features/safety/api';

interface SosReport {
  tripId?: string;
  latitude: number;
  longitude: number;
  message?: string;
}

interface SafetyState {
  sosActive: boolean;
  incidentReportId: string | null;
  loading: boolean;
  error: string | null;
}

const initialState: SafetyState = {
  sosActive: false,
  incidentReportId: null,
  loading: false,
  error: null,
};

export const triggerSos = createAsyncThunk(
  'safety/triggerSos',
  async (payload: SosReport, { rejectWithValue }) => {
    try {
      return await safetyApi.triggerSos(payload);
    } catch (error: unknown) {
      return rejectWithValue(error instanceof Error ? error.message : 'SOS failed');
    }
  },
);

const safetySlice = createSlice({
  name: 'safety',
  initialState,
  reducers: {
    clearSos: state => {
      state.sosActive = false;
      state.incidentReportId = null;
    },
    clearSafetyError: state => {
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(triggerSos.pending, state => { state.loading = true; state.error = null; })
      .addCase(triggerSos.fulfilled, (state, action) => {
        state.loading = false;
        state.sosActive = true;
        state.incidentReportId = action.payload.incidentId;
      })
      .addCase(triggerSos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearSos, clearSafetyError } = safetySlice.actions;
export default safetySlice.reducer;
