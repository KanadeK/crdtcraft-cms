import { ConflictScenario, ContentItem, MediaMetadata, Site, Tag } from "./models";

const baseTime = "2026-07-18T00:00:00.000Z";

const tags: Tag[] = [
  { id: "local-first", label: "Local-first", color: "#2e7e6f" },
  { id: "astro", label: "Astro", color: "#ed5f4b" },
  { id: "docs", label: "Docs", color: "#4f6f78" },
  { id: "release", label: "Release", color: "#7f5a3b" }
];

const media: MediaMetadata[] = [
  {
    id: "hero-cms",
    filename: "hero-cms.svg",
    alt: "CRDTCraft CMS content workspace",
    mimeType: "image/svg+xml",
    sizeBytes: 1842,
    checksum: "sha256-demo-hero-cms"
  },
  {
    id: "merge-timeline",
    filename: "merge-timeline.svg",
    alt: "Field-level merge timeline",
    mimeType: "image/svg+xml",
    sizeBytes: 2110,
    checksum: "sha256-demo-merge-timeline"
  }
];

function item(template: Site["template"], index: number, kind: ContentItem["kind"], title: string): ContentItem {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return {
    id: `${template}-${index}`,
    kind,
    slug,
    title,
    summary: `${title} for teams publishing static content without a traditional backend.`,
    body: [
      `# ${title}`,
      "",
      `This synthetic ${template} entry demonstrates offline editing, source attribution, and portable Markdown export.`,
      "",
      "- Edit locally in IndexedDB.",
      "- Merge deterministic CRDT events.",
      "- Export content collections for Astro."
    ].join("\n"),
    tags: index % 2 === 0 ? ["local-first", "astro"] : ["docs", "release"],
    mediaIds: index % 3 === 0 ? ["merge-timeline"] : ["hero-cms"],
    status: index % 4 === 0 ? "review" : "published",
    updatedAt: baseTime,
    sourceSession: "seed"
  };
}

export function makeSampleSite(template: Site["template"]): Site {
  const technical = [
    "Edge Notes for Offline Publishing",
    "CRDT Merge Anatomy",
    "Astro Collections from Browser State",
    "Encrypted Backups in Practice",
    "IndexedDB Content Modeling",
    "Conflict Review for Editors",
    "Portable Markdown Pipelines",
    "No Telemetry CMS Operations"
  ];
  const product = [
    "Product Overview",
    "Install and First Run",
    "Content Model Guide",
    "Backup and Restore",
    "Merge Review Workflow",
    "Astro Export Recipe",
    "Accessibility Notes",
    "Release Operations"
  ];
  const titles = template === "technical-blog" ? technical : product;
  return {
    id: template,
    name: template === "technical-blog" ? "Technical Blog" : "Product Documentation",
    description:
      template === "technical-blog"
        ? "A synthetic technical blog for local-first publishing demos."
        : "A synthetic product documentation site for static export demos.",
    template,
    generatedAt: baseTime,
    tags,
    media,
    content: titles.map((title, index) => item(template, index + 1, index === 1 ? "page" : "article", title))
  };
}

export function makeConflictScenarios(site: Site): ConflictScenario[] {
  const first = site.content[0].id;
  const second = site.content[1].id;
  return [
    {
      id: `${site.template}-title-conflict`,
      label: "Concurrent title and summary edits",
      baseContentId: first,
      events: [
        {
          id: `${site.template}-a-title`,
          contentId: first,
          field: "title",
          value: `${site.content[0].title}: field notes`,
          sessionId: "browser-a",
          label: "Browser A refined title",
          logicalClock: 1,
          timestamp: "2026-07-18T00:01:00.000Z"
        },
        {
          id: `${site.template}-b-summary`,
          contentId: first,
          field: "summary",
          value: "A concise merged summary written while offline.",
          sessionId: "browser-b",
          label: "Browser B rewrote summary",
          logicalClock: 1,
          timestamp: "2026-07-18T00:01:30.000Z"
        }
      ]
    },
    {
      id: `${site.template}-body-conflict`,
      label: "Same field body edit convergence",
      baseContentId: second,
      events: [
        {
          id: `${site.template}-a-body`,
          contentId: second,
          field: "body",
          value: `${site.content[1].body}\n\nSession A added deployment notes.`,
          sessionId: "browser-a",
          label: "Browser A body edit",
          logicalClock: 2,
          timestamp: "2026-07-18T00:02:00.000Z"
        },
        {
          id: `${site.template}-b-body`,
          contentId: second,
          field: "body",
          value: `${site.content[1].body}\n\nSession B added review notes.`,
          sessionId: "browser-b",
          label: "Browser B body edit",
          logicalClock: 3,
          timestamp: "2026-07-18T00:02:30.000Z"
        }
      ]
    }
  ];
}

export function getSampleTemplates(): Site[] {
  return [makeSampleSite("technical-blog"), makeSampleSite("product-docs")];
}
