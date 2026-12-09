import "vite-plus/test/config";
import { defineConfig } from "vite-plus";
import blacksmith from "@useblacksmith/vitest";

export default defineConfig({
  plugins: [blacksmith({ cacheKey: "r08-speed-cold2k" })],
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
    setupFiles: [
      "../shared/src/testing/longTempDir.ts",
      "../shared/src/testing/providerEnv.ts",
      "../shared/src/testing/gitEnv.ts",
    ],
  },
});
