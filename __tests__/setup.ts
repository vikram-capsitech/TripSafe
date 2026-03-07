// Jest setup file: mock all native modules
jest.mock('react-native-config', () => ({
  default: {
    APP_ENV: 'test',
    API_BASE_URL: 'http://test.localhost:3000',
    SOCKET_URL: 'http://test.localhost:3001',
    SENTRY_DSN: '',
  },
}));

jest.mock('react-native-keychain', () => ({
  setGenericPassword: jest.fn().mockResolvedValue(true),
  getGenericPassword: jest.fn().mockResolvedValue({ password: 'test-token' }),
  resetGenericPassword: jest.fn().mockResolvedValue(true),
}));

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);
