const nextJest = require("next/jest");

const createJestConfig = nextJest({
  dir: "./",
});

const customJestConfig = {
  testEnvironment: "jest-environment-jsdom",
  setupFilesAfterEnv: ["<rootDir>/.jest/setup.ts"],
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
  },
};

// Only transform react-leaflet ESM packages inside node_modules
module.exports = async () => ({
  ...(await createJestConfig(customJestConfig)()),
  transformIgnorePatterns: [
    "/node_modules/(?!\\.pnpm/(?:react-leaflet|@react-leaflet)|(?:react-leaflet|@react-leaflet))",
    "^.+\\.module\\.(css|sass|scss)$",
  ],
});
