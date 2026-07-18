import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import {
  createCrdtDocument,
  encodeDocument,
  materializeSite,
  mergeDocumentUpdates,
  recordFieldEdit
} from "../src/core/crdt";
import { exportAstroCollection, exportJson, exportMarkdown } from "../src/core/exporters";
import { makeConflictScenarios, makeSampleSite } from "../src/core/samples";
import { createExportBundle } from "../src/adapters/exportBundle";

mkdirSync("dist-demo", { recursive: true });
const site = makeSampleSite("technical-blog");
const scenario = makeConflictScenarios(site)[0];
const browserA = createCrdtDocument(site);
const browserB = createCrdtDocument(site);
recordFieldEdit(browserA, scenario.events[0]);
recordFieldEdit(browserB, scenario.events[1]);
const merged = materializeSite(mergeDocumentUpdates(encodeDocument(browserA), encodeDocument(browserB)));
const bundle = createExportBundle("technical-blog-demo", [
  exportJson(merged),
  ...exportMarkdown(merged),
  ...exportAstroCollection(merged)
]);

for (const file of bundle.files) {
  const outPath = join("dist-demo", file.path);
  mkdirSync(outPath.split(/[\\/]/).slice(0, -1).join("/") || "dist-demo", { recursive: true });
  writeFileSync(outPath, file.content);
}
writeFileSync("dist-demo/manifest.json", `${JSON.stringify(bundle.manifest, null, 2)}\n`);
console.log(`Demo written with ${bundle.manifest.fileCount} files and ${bundle.manifest.totalBytes} bytes`);
