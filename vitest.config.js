import { defineConfig } from "vitest/config";
export default defineConfig({
  test: {
    include: ["tests/unit/**/*.test.js", "tests/api/**/*.test.js"],
    reporters: ["default", "json"],
    outputFile: "reports/raw/vitest.json",
    coverage: {
      provider: "v8",
      include: ["src/**/*.js"],
      reporter: ["text", "json-summary", "html"],
      thresholds: { lines: 80, functions: 80, branches: 75, statements: 80 },
    },
  },
});
