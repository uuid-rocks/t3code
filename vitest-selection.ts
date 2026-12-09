// @effect-diagnostics nodeBuiltinImport:off - Vitest loads this from config, outside any Effect runtime.
import blacksmithExport from "@useblacksmith/vitest";
import type { Plugin } from "vite-plus";

const blacksmith: typeof blacksmithExport =
  typeof blacksmithExport === "function"
    ? blacksmithExport
    : (blacksmithExport as unknown as { default: typeof blacksmithExport }).default;

// bsv r08b gaps: BSV_MODE=select loads the plugin with BSV_CACHE_KEY; anything else leaves it out.
export function testSelectionPlugins(): Plugin[] {
  if (process.env.BSV_MODE !== "select") return [];
  return [blacksmith({ cacheKey: process.env.BSV_CACHE_KEY || "r08b-gaps-unset" })];
}
