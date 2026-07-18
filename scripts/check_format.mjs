import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const ignored = new Set([
  "node_modules",
  ".git",
  ".tmp",
  "dist",
  "coverage",
  "dist-release",
  "dist-demo",
  "playwright-report",
  "test-results"
]);
let failures = 0;

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    if (ignored.has(entry)) continue;
    const file = join(dir, entry);
    const stat = statSync(file);
    if (stat.isDirectory()) {
      walk(file);
      continue;
    }
    if (!/\.(ts|tsx|js|mjs|md|yml|yaml|json|css|html)$/.test(entry)) continue;
    const text = readFileSync(file, "utf8");
    if (!text.endsWith("\n")) {
      console.error(`Missing final newline: ${file}`);
      failures += 1;
    }
    if (/[ \t]$/m.test(text)) {
      console.error(`Trailing whitespace: ${file}`);
      failures += 1;
    }
  }
}

walk(process.cwd());
if (failures > 0) process.exit(1);
