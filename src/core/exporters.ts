import { ContentItem, Site } from "./models";

export type ExportFile = {
  path: string;
  content: string;
};

function frontmatter(item: ContentItem): string {
  const tags = item.tags.map((tag) => `  - ${tag}`).join("\n");
  const media = item.mediaIds.map((id) => `  - ${id}`).join("\n");
  return [
    "---",
    `title: ${JSON.stringify(item.title)}`,
    `summary: ${JSON.stringify(item.summary)}`,
    `status: ${item.status}`,
    `updatedAt: ${item.updatedAt}`,
    "tags:",
    tags || "  []",
    "media:",
    media || "  []",
    "---"
  ].join("\n");
}

export function exportMarkdown(site: Site): ExportFile[] {
  return site.content.map((item) => ({
    path: `${item.kind === "page" ? "pages" : "posts"}/${item.slug}.md`,
    content: `${frontmatter(item)}\n\n${item.body}\n`
  }));
}

export function exportJson(site: Site): ExportFile {
  return {
    path: "crdtcraft-site.json",
    content: `${JSON.stringify(site, null, 2)}\n`
  };
}

export function exportAstroCollection(site: Site): ExportFile[] {
  return [
    {
      path: "src/content.config.ts",
      content: [
        "import { defineCollection, z } from 'astro:content';",
        "import { glob } from 'astro/loaders';",
        "",
        "const content = defineCollection({",
        "  loader: glob({ pattern: '**/*.md', base: './src/content/content' }),",
        "  schema: z.object({",
        "    title: z.string(),",
        "    summary: z.string(),",
        "    status: z.enum(['draft', 'review', 'published']),",
        "    updatedAt: z.coerce.date(),",
        "    tags: z.array(z.string()),",
        "    media: z.array(z.string())",
        "  })",
        "});",
        "",
        "export const collections = { content };",
        ""
      ].join("\n")
    },
    ...exportMarkdown(site).map((file) => ({
      path: `src/content/content/${file.path.split("/").at(-1)}`,
      content: file.content
    }))
  ];
}
