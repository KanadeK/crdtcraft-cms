import { existsSync, readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

const required = ["dist-release/crdtcraft-cms-v0.1.0.zip", "dist-release/SHA256SUMS.txt"];
for (const file of required) {
  if (!existsSync(file)) throw new Error(`Missing release artifact: ${file}`);
}
if (!readFileSync("CHANGELOG.md", "utf8").includes("v0.1.0")) {
  throw new Error("CHANGELOG.md must document v0.1.0");
}
const status = spawnSync("git", ["status", "--short"], {
  encoding: "utf8",
  shell: process.platform === "win32"
});
if (status.status !== 0) throw new Error(status.stderr);
if (status.stdout.trim()) throw new Error(`Working tree is not clean:\n${status.stdout}`);
console.log("Release check passed");
