import type { Config } from "jest";

const config: Config = {
  testEnvironment: "jsdom",
  roots: ["<rootDir>/src"],
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  moduleNameMapper: {
    "^@mhadm/ui-kit/api/(.*)$": "<rootDir>/src/mh-web-core/ui-kit/src/api/$1",
    "^@mhadm/ui-kit/(.*)$": "<rootDir>/src/mh-web-core/ui-kit/src/$1",
    "^@mhadm/ui-kit$": "<rootDir>/src/mh-web-core/ui-kit/src/index.ts",
    "^@mhadm/core/globals.css$": "<rootDir>/src/mh-web-core/globals.css",
    "^@mhadm/core/server$": "<rootDir>/src/mh-web-core/server.ts",
    "^@mhadm/core$": "<rootDir>/src/mh-web-core/index.ts",
    "^@mhadm/sdk-next/client$":
      "<rootDir>/src/mh-web-core/sdk-next/src/client.ts",
    "^@mhadm/sdk-next/(.*)$": "<rootDir>/src/mh-web-core/sdk-next/src/$1",
    "^@mhadm/sdk-next$": "<rootDir>/src/mh-web-core/sdk-next/src/index.ts",
    "^@mhadm/utility/(.*)$": "<rootDir>/src/mh-web-core/utility/src/$1",
    "^@mhadm/utility$": "<rootDir>/src/mh-web-core/utility/src/index.ts",
    "^components/(.*)$": "<rootDir>/src/components/$1",
    "^lib/(.*)$": "<rootDir>/src/lib/$1",
    "^assets/(.*)$": "<rootDir>/src/assets/$1",
    "\\.(css|less|scss|sass)$": "identity-obj-proxy",
    "\\.svg$": "<rootDir>/__mocks__/fileMock.js",
  },
  transform: {
    "^.+\\.tsx?$": [
      "ts-jest",
      {
        tsconfig: "tsconfig.jest.json",
      },
    ],
  },
  transformIgnorePatterns: [
    "/node_modules/(?!(embla-carousel|embla-carousel-react|@radix-ui|class-variance-authority|clsx|tailwind-merge|framer-motion|motion)/)",
  ],
  testMatch: ["**/__tests__/**/*.{test,spec}.{ts,tsx}", "**/*.test.{ts,tsx}"],
  testPathIgnorePatterns: [
    "/node_modules/",
    "<rootDir>/src/mh-web-core/sdk-api/",
    "<rootDir>/src/mh-web-core/sdk-next/",
    "<rootDir>/src/lib/env/",
    "<rootDir>/src/lib/webview/",
  ],
  collectCoverageFrom: [
    "src/mh-web-core/ui-kit/src/components/**/*.{ts,tsx}",
    "!src/mh-web-core/ui-kit/src/components/**/*.stories.{ts,tsx}",
    "!src/mh-web-core/ui-kit/src/components/**/*.mock.{ts,tsx}",
    "!src/mh-web-core/ui-kit/src/components/**/index.ts",
    "!src/mh-web-core/ui-kit/src/components/**/*.types.ts",
  ],
  coverageDirectory: "coverage",
  coverageReporters: ["text", "text-summary", "lcov", "json-summary"],
  coverageThreshold: {
    global: {
      branches: 60,
      functions: 60,
      lines: 60,
      statements: 60,
    },
  },
};

export default config;
