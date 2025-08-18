module.exports = {
  preset: 'react-native',
  transform: {
    '^.+\\.[jt]sx?$': 'babel-jest',
  },
  testPathIgnorePatterns: ['/node_modules/', '/src/__tests__/test-utils.tsx'],
  transformIgnorePatterns: [
    'node_modules/(?!(react-native' +
      '|@react-native' +
      '|react-native-gesture-handler' +
      '|react-native-reanimated' +
      '|react-native-country-picker-modal' +
      '|react-native-country-codes-picker' +
      '|@react-navigation' +
      '|react-redux' +
      '|@react-native-community' +
      '|react-native-toast-message' +
      '|react-native-safe-area-context' +
      '|@d11/react-native-fast-image' +
      '|@react-native-cookies' +
      '|react-native-config' +
      '|react-native-url-polyfill' + // ✅ no `/auto` here
      '|fdk-store' +
      '|@gofynd/fdk-store-gql' +
      ')/)',
  ],
  setupFilesAfterEnv: [
    './jest.setup.js',
    '@testing-library/jest-native/extend-expect',
    './node_modules/react-native-gesture-handler/jestSetup.js',
  ],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '\\.svg$': '<rootDir>/__mocks__/svgMock.js',
    '\\.(jpg|jpeg|png)$': '<rootDir>/__mocks__/fileMock.js',
  },
};
