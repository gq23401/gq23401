import type {Config} from 'jest';

const config: Config = {
  clearMocks: true,
  collectCoverage: true,
  coverageDirectory: "coverage",
  preset: "ts-jest/presets/js-with-ts",
  moduleFileExtensions: ["js", "jsx", "ts", "tsx", "json", "node"],
  moduleNameMapper: {
    "\\.(css|scss)$": "<rootDir>/__mocks__/emptyMock.js",
  },
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
  testEnvironment: "jest-environment-jsdom",
  transform: {
    "^.+\\.(ts|tsx)$": "ts-jest",
    "^.+\\.svg$": "<rootDir>/__mocks__/svgTransform.js"
  },
  collectCoverageFrom: [
    "src/App.tsx",
    "src/utils/delivery-function.ts",
  ]
};

export default config;
