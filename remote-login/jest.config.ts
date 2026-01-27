import type { Config } from "jest";
const config: Config = {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/src/setupTests.ts"],
  moduleNameMapper: {
    "\\.module\\.(css|scss)$": "<rootDir>/src/__mocks__/styleMock.ts",
    "\\.(css|scss)$": "<rootDir>/src/__mocks__/styleMock.ts"
  },
  moduleFileExtensions: ["ts", "tsx", "js"],
  transform: {
    "^.+\\.tsx?$": "ts-jest",
  },
};
export default config;
