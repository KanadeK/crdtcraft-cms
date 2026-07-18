import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const markerWords = ["TO" + "DO", "FIX" + "ME", "Not" + "Implemented", "lorem " + "ipsum", "coming " + "soon"];
const forbidden = new RegExp(`\\b(${markerWords.join("|")})\\b`, "i");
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
    } else if (/\.(ts|tsx|js|mjs|md|yml|yaml|json|css|html)$/.test(entry)) {
      const text = readFileSync(file, "utf8");
      if (forbidden.test(text)) {
        console.error(`Forbidden empty-implementation marker in ${file}`);
        failures += 1;
      }
    }
  }
}

walk(root);
if (failures > 0) process.exit(1);
