import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

import { authApi } from '@features/auth/api';
import { SecureStorage } from '@services/storage/secure';
import type { User } from '@features/auth/types';

// ─── Types ─────────────────────────────────────────────────────────────────
interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  otpSent: boolean;
  phoneNumber: string;
}

const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  loading: false,
  error: null,
  otpSent: false,
  phoneNumber: '',
};

// ─── Thunks ────────────────────────────────────────────────────────────────
export const sendOtp = createAsyncThunk(
  'auth/sendOtp',
  async (phone: string, { rejectWithValue }) => {
    try {
      await authApi.startOtp(phone);
      return phone;
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to send OTP';
      return rejectWithValue(message);
    }
  },
);

export const verifyOtp = createAsyncThunk(
  'auth/verifyOtp',
  async ({ phone, code }: { phone: string; code: string }, { rejectWithValue }) => {
    try {
      const response = await authApi.verifyOtp(phone, code);
      await SecureStorage.setToken(response.token);
      return response;
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'OTP verification failed';
      return rejectWithValue(message);
    }
  },
);

export const logout = createAsyncThunk('auth/logout', async () => {
  await SecureStorage.clearAll();
});

// ─── Slice ─────────────────────────────────────────────────────────────────
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
    },
    clearError: state => {
      state.error = null;
    },
    setPhoneNumber: (state, action: PayloadAction<string>) => {
      state.phoneNumber = action.payload;
    },
  },
  extraReducers: builder => {
    // sendOtp
    builder
      .addCase(sendOtp.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(sendOtp.fulfilled, (state, action) => {
        state.loading = false;
        state.otpSent = true;
        state.phoneNumber = action.payload;
      })
      .addCase(sendOtp.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });

    // verifyOtp
    builder
      .addCase(verifyOtp.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(verifyOtp.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
        state.user = action.payload.user;
        state.isAuthenticated = true;
        state.otpSent = false;
      })
      .addCase(verifyOtp.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });

    // logout
    builder.addCase(logout.fulfilled, () => initialState);
  },
});

export const { setUser, clearError, setPhoneNumber } = authSlice.actions;
export default authSlice.reducer;
