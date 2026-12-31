module.exports = {
  rootDir: '../../',
  roots: ['<rootDir>/apps/mobile/src'],
  testMatch: ['**/__tests__/**/*.test.ts', '**/**/*.test.ts', '**/**/*.spec.ts'],
  testEnvironment: 'node',
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json'],
  transform: {
    '^.+\\.(ts|tsx)$': ['ts-jest', { isolatedModules: true }],
  },
  transformIgnorePatterns: ['node_modules'],
  moduleNameMapper: {
    '^expo-local-authentication$': '<rootDir>/apps/mobile/src/__mocks__/expo-local-authentication.ts',
    '^expo-secure-store$': '<rootDir>/apps/mobile/src/__mocks__/expo-secure-store.ts',
    '^react-native$': '<rootDir>/apps/mobile/src/__mocks__/react-native.ts',
  },
};
