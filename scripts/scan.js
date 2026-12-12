import { readdir, readFile, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
const skip = new Set([
  ".git",
  "node_modules",
  "coverage",
  "test-results",
  "playwright-report",
  "raw",
]);
const patterns = [
  ["private key", /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/],
  ["GitHub token", /\bgh[pousr]_[A-Za-z0-9]{30,}\b/],
  ["AWS access ID", /\bAKIA[A-Z0-9]{16}\b/],
  [
    "credential assignment",
    /(?:api[_-]?key|secret|password|token)\s*[:=]\s*["'][A-Za-z0-9_\-/+]{20,}["']/i,
  ],
];
const findings = [];
let scanned = 0;
async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (skip.has(entry.name)) continue;
    const file = path.join(dir, entry.name);
    if (entry.isSymbolicLink()) throw Error("Symlink requires review: " + file);
    if (entry.isDirectory()) {
      await walk(file);
      continue;
    }
    if (file.endsWith("security-scan.json")) continue;
    const text = await readFile(file, "utf8");
    scanned++;
    if (/^\.env/.test(entry.name))
      findings.push({ file, rule: "environment file" });
    for (const [rule, pattern] of patterns)
      if (pattern.test(text)) findings.push({ file, rule });
  }
}
await walk(".");
await mkdir("reports", { recursive: true });
await writeFile(
  "reports/security-scan.json",
  JSON.stringify(
    {
      executedAt: new Date().toISOString(),
      scannedFiles: scanned,
      findings,
      scope:
        "Source and documentation; excludes dependencies, Git metadata and generated raw artifacts. Pattern scan only; not proof of confidentiality.",
    },
    null,
    2,
  ) + "\n",
);
console.log(
  `Scanned ${scanned} files; ${findings.length} findings (values never printed).`,
);
if (findings.length) process.exitCode = 1;
