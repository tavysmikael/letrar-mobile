module.exports = {
  preset: 'jest-expo',
  clearMocks: true,
  restoreMocks: true,
  testMatch: ['<rootDir>/tests/**/*.test.ts', '<rootDir>/tests/**/*.test.tsx'],
  testPathIgnorePatterns: ['/node_modules/', '\\.integration\\.test\\.ts$'],
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/core/audio/bundled-audio.ts',
  ],
  coverageReporters: ['text', 'lcov'],
  coverageThreshold: {
    './src/features/onboarding/domain/': { lines: 80, branches: 80 },
  },
};
