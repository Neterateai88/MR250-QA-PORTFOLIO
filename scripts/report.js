import { readFile, writeFile } from "node:fs/promises";
import os from "node:os";
const read = async (path) => JSON.parse(await readFile(path, "utf8"));
const unit = await read("reports/raw/vitest.json"),
  browser = await read("reports/raw/playwright.json"),
  coverage = await read("coverage/coverage-summary.json");
const stats = browser.stats;
const report = {
  generatedAt: new Date().toISOString(),
  environment: {
    node: process.version,
    platform: os.platform(),
    arch: os.arch(),
  },
  vitest: {
    total: unit.numTotalTests,
    passed: unit.numPassedTests,
    failed: unit.numFailedTests,
    pending: unit.numPendingTests,
  },
  playwright: {
    passed: stats.expected,
    failed: stats.unexpected,
    flaky: stats.flaky,
    skipped: stats.skipped,
    projects: browser.config.projects.map((p) => p.name),
  },
  coverage: coverage.total,
};
await writeFile(
  "reports/execution.json",
  JSON.stringify(report, null, 2) + "\n",
);
await writeFile(
  "reports/EXECUTION.md",
  `# Actual test execution\n\nGenerated: ${report.generatedAt}\n\nEnvironment: Node ${process.version}, ${os.platform()} ${os.arch()}.\n\n| Suite | Passed | Failed | Skipped/pending |\n| --- | ---: | ---: | ---: |\n| Vitest unit, regression and API | ${unit.numPassedTests} | ${unit.numFailedTests} | ${unit.numPendingTests} |\n| Playwright desktop and mobile Chromium | ${stats.expected} | ${stats.unexpected} | ${stats.skipped} |\n\nFlaky browser tests: ${stats.flaky}. Retries are disabled.\n\nSource coverage: lines ${coverage.total.lines.pct}%, statements ${coverage.total.statements.pct}%, functions ${coverage.total.functions.pct}%, branches ${coverage.total.branches.pct}%. Scope: src/*.js; excludes the inline browser script.\n\nCommands: npm test; npm run test:e2e; npm run scan; npm run report. Raw JSON, coverage HTML/JSON, screenshots and traces are generated locally; CI uploads artifacts for 14 days. This report is a local execution snapshot, not a claim of CI success or production reliability.\n`,
);
console.log("Execution reports generated from runner output.");
if (
  unit.numFailedTests ||
  stats.unexpected ||
  stats.flaky ||
  unit.numPendingTests ||
  stats.skipped
)
  process.exitCode = 1;
