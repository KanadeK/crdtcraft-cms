import { createExportBundle, readBundleFile } from "../../src/adapters/exportBundle";

it("creates a bundle manifest and reads files by path", () => {
  const bundle = createExportBundle("demo", [
    { path: "a.md", content: "# A\n" },
    { path: "nested/b.json", content: "{}\n" }
  ]);
  expect(bundle.manifest.fileCount).toBe(2);
  expect(bundle.manifest.totalBytes).toBeGreaterThan(4);
  expect(readBundleFile(bundle, "a.md")).toBe("# A\n");
});

it("rejects duplicate export paths", () => {
  expect(() =>
    createExportBundle("bad", [
      { path: "a.md", content: "one" },
      { path: "a.md", content: "two" }
    ])
  ).toThrow(/Duplicate export paths/);
});
