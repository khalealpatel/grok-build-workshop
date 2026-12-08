import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Lets tests import app code that uses the "@/..." shortcut from tsconfig.json.
export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL(".", import.meta.url)) },
  },
});
