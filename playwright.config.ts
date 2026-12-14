import { defineConfig } from "@playwright/test";
export default defineConfig({
  testMatch: "**/*.spec.ts",
  use: { baseURL: "http://127.0.0.1:3418" },
  webServer: {
    command: "node_modules/.bin/next start -H 127.0.0.1 -p 3418",
    url: "http://127.0.0.1:3418",
    reuseExistingServer: true,
  },
});
