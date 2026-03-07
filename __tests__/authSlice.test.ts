/**
 * Auth Slice Unit Tests
 * Tests reducers, initial state, and thunk action creators
 */

import authReducer, {
  setUser,
  clearError,
  setPhoneNumber,
  sendOtp,
  verifyOtp,
} from '../src/features/auth/slice/authSlice';

// ─── Initial State ─────────────────────────────────────────────────────────
describe('authSlice – initial state', () => {
  it('should return the initial state', () => {
    const state = authReducer(undefined, { type: '@@INIT' });
    expect(state).toEqual({
      user: null,
      token: null,
      isAuthenticated: false,
      loading: false,
      error: null,
      otpSent: false,
      phoneNumber: '',
    });
  });
});

// ─── Synchronous Reducers ──────────────────────────────────────────────────
describe('authSlice – synchronous reducers', () => {
  it('setPhoneNumber should update phoneNumber', () => {
    const state = authReducer(undefined, setPhoneNumber('+919876543210'));
    expect(state.phoneNumber).toBe('+919876543210');
  });

  it('clearError should reset error to null', () => {
    const stateWithError = authReducer(undefined, { type: '@@INIT' });
    const errorState = { ...stateWithError, error: 'Some error' };
    const result = authReducer(errorState, clearError());
    expect(result.error).toBeNull();
  });

  it('setUser should set the user object', () => {
    const mockUser = {
      id: 'user-1',
      phone: '+919876543210',
      isProfileComplete: false,
      createdAt: new Date().toISOString(),
    };
    const state = authReducer(undefined, setUser(mockUser));
    expect(state.user).toEqual(mockUser);
  });
});

// ─── Async Thunks – sendOtp ────────────────────────────────────────────────
describe('authSlice – sendOtp thunk', () => {
  it('pending should set loading = true and clear error', () => {
    const action = { type: sendOtp.pending.type };
    const state = authReducer(undefined, action);
    expect(state.loading).toBe(true);
    expect(state.error).toBeNull();
  });

  it('fulfilled should set otpSent = true with the phone number', () => {
    const action = { type: sendOtp.fulfilled.type, payload: '+919876543210' };
    const state = authReducer(undefined, action);
    expect(state.loading).toBe(false);
    expect(state.otpSent).toBe(true);
    expect(state.phoneNumber).toBe('+919876543210');
  });

  it('rejected should set error and loading = false', () => {
    const action = { type: sendOtp.rejected.type, payload: 'Network error' };
    const state = authReducer(undefined, action);
    expect(state.loading).toBe(false);
    expect(state.error).toBe('Network error');
  });
});

// ─── Async Thunks – verifyOtp ─────────────────────────────────────────────
describe('authSlice – verifyOtp thunk', () => {
  it('pending should set loading = true', () => {
    const action = { type: verifyOtp.pending.type };
    const state = authReducer(undefined, action);
    expect(state.loading).toBe(true);
  });

  it('fulfilled should authenticate the user and store token', () => {
    const mockPayload = {
      token: 'jwt-token-abc',
      refreshToken: 'refresh-abc',
      user: {
        id: 'user-1',
        phone: '+919876543210',
        isProfileComplete: true,
        createdAt: new Date().toISOString(),
      },
    };
    const action = { type: verifyOtp.fulfilled.type, payload: mockPayload };
    const state = authReducer(undefined, action);
    expect(state.isAuthenticated).toBe(true);
    expect(state.token).toBe('jwt-token-abc');
    expect(state.user?.id).toBe('user-1');
    expect(state.loading).toBe(false);
    expect(state.otpSent).toBe(false);
  });

  it('rejected should set error and loading = false', () => {
    const action = { type: verifyOtp.rejected.type, payload: 'Invalid OTP' };
    const state = authReducer(undefined, action);
    expect(state.loading).toBe(false);
    expect(state.error).toBe('Invalid OTP');
    expect(state.isAuthenticated).toBe(false);
  });
});
