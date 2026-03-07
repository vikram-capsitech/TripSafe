/**
 * Global TypeScript declarations for TripSafe
 */

// react-native-config types
declare module 'react-native-config' {
  interface NativeConfig {
    APP_ENV?: 'development' | 'staging' | 'production';
    API_BASE_URL?: string;
    SOCKET_URL?: string;
    SENTRY_DSN?: string;
  }
  const Config: NativeConfig;
  export default Config;
}

// __DEV__ global
declare const __DEV__: boolean;
