import { configDefaults, defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  worker: {
    format: "es",
  },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./src/setupTests.ts",
    // Project-level Claude skills ship their own tests: never collect them.
    exclude: [...configDefaults.exclude, ".claude/**"],
    // Files without tests still count.
    coverage: { include: ["src/**/*.{ts,tsx}"] },
  },
});
