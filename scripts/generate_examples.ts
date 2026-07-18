import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { getSampleTemplates, makeConflictScenarios } from "../src/core/samples";

for (const site of getSampleTemplates()) {
  const dir = join("examples", site.template);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "site.json"), `${JSON.stringify(site, null, 2)}\n`);
  writeFileSync(join(dir, "conflicts.json"), `${JSON.stringify(makeConflictScenarios(site), null, 2)}\n`);
}

console.log("Example fixtures written to examples/");
