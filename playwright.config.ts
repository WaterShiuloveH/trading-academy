import { defineConfig } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

// macOS 27 restricts access to the installed Firefox app's data directories.
function firefoxLaunchOptions() {
  if (process.platform !== "darwin") return undefined;

  const root = join(tmpdir(), "trading-academy-playwright-firefox");
  const data = join(root, "data");
  const cache = join(root, "cache");
  for (const dir of [data, cache]) mkdirSync(dir, { recursive: true, mode: 0o700 });

  return {
    env: { ...process.env, MOZ_APP_DATA: data, MOZ_LOCAL_APP_DATA: cache },
  };
}

export default defineConfig({
  testMatch: "**/*.spec.ts",
  projects: (["chromium", "webkit", "firefox"] as const).map((browserName) => ({
    name: browserName,
    use: {
      browserName,
      launchOptions: browserName === "firefox" ? firefoxLaunchOptions() : undefined,
    },
  })),
  use: { baseURL: "http://127.0.0.1:3431" },
  webServer: {
    command: "node_modules/.bin/next start -H 127.0.0.1 -p 3431",
    url: "http://127.0.0.1:3431",
    reuseExistingServer: true,
  },
});
