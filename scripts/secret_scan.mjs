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
const secretPatterns = [
  /gh[pousr]_[A-Za-z0-9_]{20,}/g,
  /sk-[A-Za-z0-9]{20,}/g,
  /(?:password|secret|token|api[_-]?key)\s*[:=]\s*['"][^'"]{8,}['"]/gi
];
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
    if (!/\.(ts|tsx|js|mjs|md|yml|yaml|json|css|html|svg)$/.test(entry)) continue;
    const text = readFileSync(file, "utf8");
    for (const pattern of secretPatterns) {
      if (pattern.test(text)) {
        console.error(`Potential secret in ${file}`);
        failures += 1;
      }
      pattern.lastIndex = 0;
    }
  }
}

walk(process.cwd());
if (failures > 0) process.exit(1);
console.log("No secret-shaped values found");
