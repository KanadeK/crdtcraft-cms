import { applyFieldEdits, contentByTag, detectSensitiveText, slugify } from "../../src/core/content";
import { makeConflictScenarios, makeSampleSite } from "../../src/core/samples";

it("validates sample templates with eight entries", () => {
  const site = makeSampleSite("technical-blog");
  expect(site.content).toHaveLength(8);
  expect(site.tags.map((tag) => tag.id)).toContain("local-first");
});

it("applies field edits deterministically", () => {
  const site = makeSampleSite("product-docs");
  const scenario = makeConflictScenarios(site)[1];
  const merged = applyFieldEdits(site, [...scenario.events].reverse());
  expect(merged.content[1].body).toContain("Session B added review notes.");
  expect(merged.content[1].sourceSession).toBe("browser-b");
});

it("filters content by tag and creates safe slugs", () => {
  const site = makeSampleSite("technical-blog");
  expect(contentByTag(site, "local-first").length).toBeGreaterThan(0);
  expect(slugify(" Astro + CRDT Export! ")).toBe("astro-crdt-export");
});

it("detects secret-shaped text in exports", () => {
  const matches = detectSensitiveText("api_key='abc12345secretvalue' and safe text");
  expect(matches[0]).toContain("api_key");
});
