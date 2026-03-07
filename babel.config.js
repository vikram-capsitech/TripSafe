module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json', '.native.js'],
        alias: {
          '@app': './src/app',
          '@navigation': './src/navigation',
          '@features': './src/features',
          '@services': './src/services',
          '@shared': './src/shared',
          '@store': './src/store',
          '@localization': './src/localization',
          '@types': './src/types',
          '@assets': './assets',
        },
      },
    ],
    // Reanimated plugin must be LAST and excluded in test environment
    ...(process.env.NODE_ENV !== 'test' ? ['react-native-reanimated/plugin'] : []),
  ],
};
