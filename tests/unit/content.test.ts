import {
  applyFieldEdits,
  contentByTag,
  detectSensitiveText,
  findFieldSource,
  slugify,
  upsertContent
} from "../../src/core/content";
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
  const sample = "api_" + "key='abc12345secretvalue' and safe text";
  const matches = detectSensitiveText(sample);
  expect(matches[0]).toContain("api_key");
});

it("upserts new and existing content items", () => {
  const site = makeSampleSite("technical-blog");
  const edited = { ...site.content[0], title: "Edited Title" };
  const replaced = upsertContent(site, edited);
  expect(replaced.content).toHaveLength(8);
  expect(replaced.content[0].title).toBe("Edited Title");
  const added = upsertContent(replaced, { ...edited, id: "new-article", slug: "new-article" });
  expect(added.content).toHaveLength(9);
});

it("finds the latest field source and returns undefined for untouched fields", () => {
  const site = makeSampleSite("product-docs");
  const events = makeConflictScenarios(site)[0].events;
  expect(findFieldSource(events, site.content[0].id, "summary")?.sessionId).toBe("browser-b");
  expect(findFieldSource(events, site.content[0].id, "status")).toBeUndefined();
});

it("returns no sensitive matches for ordinary text", () => {
  expect(detectSensitiveText("ordinary editorial copy")).toEqual([]);
});
