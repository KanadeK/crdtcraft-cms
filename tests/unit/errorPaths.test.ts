import { createExportBundle } from "../../src/adapters/exportBundle";
import { getContent, validateSite } from "../../src/core/content";
import { makeSampleSite } from "../../src/core/samples";

it("rejects invalid imported site data", () => {
  expect(() => validateSite({ id: "broken" })).toThrow();
});

it("reports missing content ids", () => {
  expect(() => getContent(makeSampleSite("technical-blog"), "missing")).toThrow(/Content item not found/);
});

it("rejects empty export bundles", () => {
  expect(() => createExportBundle("empty", [])).toThrow(/requires at least one file/);
});
