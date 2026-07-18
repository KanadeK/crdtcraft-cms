import { existsSync, readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

const required = ["dist-release/crdtcraft-cms-v0.1.0.zip", "dist-release/SHA256SUMS.txt"];
for (const file of required) {
  if (!existsSync(file)) throw new Error(`Missing release artifact: ${file}`);
}
if (!readFileSync("CHANGELOG.md", "utf8").includes("v0.1.0")) {
  throw new Error("CHANGELOG.md must document v0.1.0");
}
function run(command: string, args: string[]) {
  const executable = process.platform === "win32" && command === "node" ? "node.exe" : command;
  const result = spawnSync(executable, args, { encoding: "utf8" });
  if (result.status !== 0) throw new Error(result.stderr || result.stdout);
  return result.stdout.trim();
}

const safeDirectory = process.cwd().replace(/\\/g, "/");
const status = spawnSync("git", ["-c", `safe.directory=${safeDirectory}`, "status", "--short"], {
  encoding: "utf8"
});
if (status.status !== 0) throw new Error(status.stderr);
if (status.stdout.trim()) throw new Error(`Working tree is not clean:\n${status.stdout}`);
run("node", ["scripts/secret_scan.mjs"]);
const authors = run("git", [
  "-c",
  `safe.directory=${safeDirectory}`,
  "log",
  "--format=%an <%ae> | %cn <%ce>"
]);
for (const line of authors.split("\n")) {
  if (line !== "KanadeK <121669563+KanadeK@users.noreply.github.com> | KanadeK <121669563+KanadeK@users.noreply.github.com>") {
    throw new Error(`Unexpected author or committer: ${line}`);
  }
}
console.log("Release check passed");
