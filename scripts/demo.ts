import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("dist-demo", { recursive: true });
writeFileSync(
  "dist-demo/crdtcraft-cms-demo.md",
  "# CRDTCraft CMS demo\n\nThe demo export is generated from repository sample data.\n"
);
console.log("Demo written to dist-demo/crdtcraft-cms-demo.md");
