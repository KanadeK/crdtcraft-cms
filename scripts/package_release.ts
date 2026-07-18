import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import AdmZip from "adm-zip";

const version = "v0.1.0";
const outDir = "dist-release";
mkdirSync(outDir, { recursive: true });

const zipPath = join(outDir, `crdtcraft-cms-${version}.zip`);
const zip = new AdmZip();
zip.addLocalFolder("dist", "dist");
zip.addLocalFile("README.md");
zip.addLocalFile("LICENSE");
zip.writeZip(zipPath);

const sums = readdirSync(outDir)
  .filter((name) => name.endsWith(".zip"))
  .map((name) => {
    const file = join(outDir, name);
    const hash = createHash("sha256").update(readFileSync(file)).digest("hex");
    const size = statSync(file).size;
    return `${hash}  ${name}  ${size} bytes`;
  })
  .join("\n");

writeFileSync(join(outDir, "SHA256SUMS.txt"), `${sums}\n`);
console.log(`Release package written to ${zipPath}`);
