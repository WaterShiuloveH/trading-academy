import { defineConfig } from "@playwright/test";
export default defineConfig({
  testMatch: "**/*.spec.ts",
  projects: (["chromium", "webkit", "firefox"] as const).map((browserName) => ({
    name: browserName,
    use: { browserName },
  })),
  use: { baseURL: "http://127.0.0.1:3418" },
  webServer: {
    command: "node_modules/.bin/next start -H 127.0.0.1 -p 3418",
    url: "http://127.0.0.1:3418",
    reuseExistingServer: true,
  },
});
