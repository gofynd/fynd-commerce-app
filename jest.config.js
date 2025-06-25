module.exports = {
  preset: 'react-native',
  transform: {
    '^.+\\.[jt]sx?$': 'babel-jest',
  },
  transformIgnorePatterns: [
    'node_modules/(?!(react-native' +
      '|@react-native' +
      '|react-native-gesture-handler' +
      '|react-native-phone-number-input' +
      '|react-native-country-picker-modal' +
      '|@react-navigation' +
      '|react-redux' +
      '|@react-navigation' + 
      '|@react-native-community' +
      '|react-native-safe-area-context' +
      ')/)',
  ],
  setupFilesAfterEnv: [
    '<rootDir>/jest.setup.js',
    '@testing-library/jest-native/extend-expect',
  ],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '\\.svg$': '<rootDir>/__mocks__/svgMock.js',
    '\\.(jpg|jpeg|png)$': '<rootDir>/__mocks__/fileMock.js',
  },  
};
