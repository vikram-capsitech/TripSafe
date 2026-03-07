/**
 * Secure Storage – react-native-keychain wrapper
 * Stores JWT token and refresh token securely in the device keychain / keystore.
 */
import * as Keychain from 'react-native-keychain';

const SERVICE_KEY = 'tripsafe_auth_token';
const REFRESH_KEY = 'tripsafe_refresh_token';

export const SecureStorage = {
  /** Save JWT access token */
  setToken: async (token: string): Promise<void> => {
    await Keychain.setGenericPassword('accessToken', token, { service: SERVICE_KEY });
  },

  /** Retrieve JWT access token (null if not found) */
  getToken: async (): Promise<string | null> => {
    try {
      const credentials = await Keychain.getGenericPassword({ service: SERVICE_KEY });
      return credentials ? credentials.password : null;
    } catch {
      return null;
    }
  },

  /** Clear JWT access token */
  clearToken: async (): Promise<void> => {
    await Keychain.resetGenericPassword({ service: SERVICE_KEY });
  },

  /** Save refresh token */
  setRefreshToken: async (token: string): Promise<void> => {
    await Keychain.setGenericPassword('refreshToken', token, { service: REFRESH_KEY });
  },

  /** Retrieve refresh token */
  getRefreshToken: async (): Promise<string | null> => {
    try {
      const credentials = await Keychain.getGenericPassword({ service: REFRESH_KEY });
      return credentials ? credentials.password : null;
    } catch {
      return null;
    }
  },

  /** Clear all stored credentials */
  clearAll: async (): Promise<void> => {
    await Promise.all([
      Keychain.resetGenericPassword({ service: SERVICE_KEY }),
      Keychain.resetGenericPassword({ service: REFRESH_KEY }),
    ]);
  },
};
