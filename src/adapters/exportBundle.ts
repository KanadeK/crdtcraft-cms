import { ExportFile } from "../core/exporters";

export type ExportBundle = {
  name: string;
  files: ExportFile[];
  manifest: {
    fileCount: number;
    totalBytes: number;
    paths: string[];
  };
};

export function createExportBundle(name: string, files: ExportFile[]): ExportBundle {
  if (!files.length) throw new Error("Export bundle requires at least one file");
  const paths = files.map((file) => file.path);
  const duplicates = paths.filter((path, index) => paths.indexOf(path) !== index);
  if (duplicates.length) throw new Error(`Duplicate export paths: ${duplicates.join(", ")}`);
  return {
    name,
    files,
    manifest: {
      fileCount: files.length,
      totalBytes: files.reduce((sum, file) => sum + new TextEncoder().encode(file.content).byteLength, 0),
      paths
    }
  };
}

export function readBundleFile(bundle: ExportBundle, path: string): string {
  const file = bundle.files.find((entry) => entry.path === path);
  if (!file) throw new Error(`Bundle file not found: ${path}`);
  return file.content;
}
