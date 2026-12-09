import "vite-plus/test/config";
import { defineConfig } from "vite-plus";
import blacksmith from "@useblacksmith/vitest";

export default defineConfig({
  plugins: [blacksmith({ cacheKey: "r08-speed-cold2k" })],
  run: {
    tasks: {
      // A local tsbuildinfo is leftover build state, not a typecheck input.
      typecheck: {
        command: "effect-tsgo tsrs --noEmit",
        cache: { input: [{ auto: true }, "!*.tsbuildinfo"] },
      },
      test: {
        command: "vp test run",
        cache: {
          // Vitest reads and rewrites these caches while running otherwise unchanged tests.
          input: [{ auto: true }, "!**/node_modules/.vite/**", "!**/node_modules/.vitest-cache/**"],
          output: [],
          untrackedEnv: [
            "BLACKSMITH_TEST_RECORDS_URL",
            "BLACKSMITH_VM_TOKEN",
            "BLACKSMITH_JOB_ADOPTION_REPORTER_PORT",
            "BLACKSMITH_KERNEL_CMDLINE",
            "GITHUB_REPOSITORY",
          ],
        },
      },
    },
  },
  test: {
    environment: "node",
    include: ["src/**/*.test.ts", "scripts/**/*.test.ts"],
  },
});
