import "vite-plus/test/config";
import { defineConfig } from "vite-plus";
import blacksmith from "@useblacksmith/vitest";

export default defineConfig({
  plugins:
    process.env.T3_NO_TEST_SELECTION === "1" ? [] : [blacksmith({ cacheKey: "r08b-ship-r10" })],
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
