import { exportAstroCollection, exportJson, exportMarkdown } from "../../src/core/exporters";
import { makeSampleSite } from "../../src/core/samples";

it("exports Markdown with frontmatter and body", () => {
  const site = makeSampleSite("technical-blog");
  const files = exportMarkdown(site);
  expect(files).toHaveLength(8);
  expect(files[0].path).toBe("posts/edge-notes-for-offline-publishing.md");
  expect(files[0].content).toContain("title:");
  expect(files[0].content).toContain("# Edge Notes for Offline Publishing");
});

it("exports empty tag and media arrays in Markdown frontmatter", () => {
  const site = makeSampleSite("technical-blog");
  const withoutTaxonomy = {
    ...site,
    content: [{ ...site.content[0], tags: [], mediaIds: [], slug: "empty-taxonomy" }]
  };
  const file = exportMarkdown(withoutTaxonomy)[0];
  expect(file.content).toContain("tags:\n  []");
  expect(file.content).toContain("media:\n  []");
});

it("exports JSON and Astro collection files", () => {
  const site = makeSampleSite("product-docs");
  expect(JSON.parse(exportJson(site).content).content).toHaveLength(8);
  const astro = exportAstroCollection(site);
  expect(astro.map((file) => file.path)).toContain("src/content.config.ts");
  expect(astro.some((file) => file.content.includes("defineCollection"))).toBe(true);
});
