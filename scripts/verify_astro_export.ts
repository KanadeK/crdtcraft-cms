import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { exportAstroCollection } from "../src/core/exporters";
import { makeSampleSite } from "../src/core/samples";

const root = join(".tmp", "astro-export");
rmSync(root, { recursive: true, force: true });
mkdirSync(join(root, "src", "pages"), { recursive: true });

for (const file of exportAstroCollection(makeSampleSite("technical-blog"))) {
  const out = join(root, file.path);
  mkdirSync(out.split(/[\\/]/).slice(0, -1).join("/") || root, { recursive: true });
  writeFileSync(out, file.content);
}

writeFileSync(
  join(root, "src", "pages", "index.astro"),
  [
    "---",
    "import { getCollection } from 'astro:content';",
    "const entries = await getCollection('content');",
    "---",
    "<html lang=\"en\">",
    "  <head><title>CRDTCraft Export Fixture</title></head>",
    "  <body>",
    "    <h1>CRDTCraft Export Fixture</h1>",
    "    <ul>{entries.map((entry) => <li>{entry.data.title}</li>)}</ul>",
    "  </body>",
    "</html>",
    ""
  ].join("\n")
);
writeFileSync(
  join(root, "astro.config.mjs"),
  "import { defineConfig } from 'astro/config';\nexport default defineConfig({ output: 'static' });\n"
);
writeFileSync(join(root, "package.json"), "{\"type\":\"module\",\"dependencies\":{\"astro\":\"latest\"}}\n");

const require = createRequire(import.meta.url);
const astroPackage = require.resolve("astro/package.json");
const astroCli = join(dirname(astroPackage), "bin", "astro.mjs");
const result = spawnSync(process.execPath, [astroCli, "build", "--root", root], {
  env: { ...process.env, ASTRO_TELEMETRY_DISABLED: "1" },
  stdio: "inherit"
});
if (result.status !== 0) process.exit(result.status ?? 1);
console.log("Astro export fixture built successfully");
