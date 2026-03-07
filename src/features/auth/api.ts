import apiClient from '@services/api/client';
import type { AuthResponse } from '@features/auth/types';

export const authApi = {
  /** POST /auth/otp/start */
  startOtp: async (phone: string): Promise<{ message: string }> => {
    const { data } = await apiClient.post<{ message: string }>('/auth/otp/start', { phone });
    return data;
  },

  /** POST /auth/otp/verify */
  verifyOtp: async (phone: string, code: string): Promise<AuthResponse> => {
    const { data } = await apiClient.post<AuthResponse>('/auth/otp/verify', { phone, code });
    return data;
  },
};
