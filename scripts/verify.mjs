import { spawnSync } from "node:child_process";

const commands = [
  ["npm", ["run", "lint"]],
  ["npm", ["run", "format:check"]],
  ["npm", ["run", "typecheck"]],
  ["npm", ["run", "test:coverage"]],
  ["npm", ["run", "test:e2e"]],
  ["npm", ["run", "verify:astro"]],
  ["npm", ["run", "build"]]
];

for (const [cmd, args] of commands) {
  const executable =
    process.platform === "win32" && cmd === "npm" && process.env.npm_execpath
      ? process.execPath
      : process.platform === "win32" && cmd === "npm"
        ? "npm.cmd"
        : cmd;
  const finalArgs = executable === process.execPath && cmd === "npm" ? [process.env.npm_execpath, ...args] : args;
  const result = spawnSync(executable, finalArgs, { stdio: "inherit" });
  if (result.error) {
    console.error(result.error.message);
    process.exit(1);
  }
  if (result.status !== 0) process.exit(result.status ?? 1);
}
