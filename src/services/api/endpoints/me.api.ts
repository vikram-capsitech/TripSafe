import apiClient from '@services/api/client';
import type { User } from '@features/auth/types';

export const meApi = {
  /** GET /me */
  getProfile: async (): Promise<User> => {
    const { data } = await apiClient.get<User>('/me');
    return data;
  },

  /** PUT /me */
  updateProfile: async (updates: Partial<User>): Promise<User> => {
    const { data } = await apiClient.put<User>('/me', updates);
    return data;
  },
};
