import { z } from "zod";

export const ContentKindSchema = z.enum(["article", "page"]);
export type ContentKind = z.infer<typeof ContentKindSchema>;

export const ContentStatusSchema = z.enum(["draft", "review", "published"]);
export type ContentStatus = z.infer<typeof ContentStatusSchema>;

export const MediaMetadataSchema = z.object({
  id: z.string().min(1),
  filename: z.string().min(1),
  alt: z.string().min(1),
  mimeType: z.string().min(1),
  sizeBytes: z.number().int().nonnegative(),
  checksum: z.string().min(8)
});
export type MediaMetadata = z.infer<typeof MediaMetadataSchema>;

export const TagSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  color: z.string().regex(/^#[0-9a-f]{6}$/i)
});
export type Tag = z.infer<typeof TagSchema>;

export const ContentItemSchema = z.object({
  id: z.string().min(1),
  kind: ContentKindSchema,
  slug: z.string().min(1).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().min(1),
  summary: z.string().min(1),
  body: z.string().min(1),
  tags: z.array(z.string().min(1)),
  mediaIds: z.array(z.string().min(1)),
  status: ContentStatusSchema,
  updatedAt: z.string().datetime(),
  sourceSession: z.string().min(1)
});
export type ContentItem = z.infer<typeof ContentItemSchema>;

export const SiteSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  description: z.string().min(1),
  template: z.enum(["technical-blog", "product-docs"]),
  generatedAt: z.string().datetime(),
  tags: z.array(TagSchema),
  media: z.array(MediaMetadataSchema),
  content: z.array(ContentItemSchema).min(1)
});
export type Site = z.infer<typeof SiteSchema>;

export const EditableFieldSchema = z.enum(["title", "summary", "body", "tags", "status"]);
export type EditableField = z.infer<typeof EditableFieldSchema>;

export const MergeEventSchema = z.object({
  id: z.string().min(1),
  contentId: z.string().min(1),
  field: EditableFieldSchema,
  value: z.union([z.string(), z.array(z.string())]),
  sessionId: z.string().min(1),
  label: z.string().min(1),
  logicalClock: z.number().int().nonnegative(),
  timestamp: z.string().datetime()
});
export type MergeEvent = z.infer<typeof MergeEventSchema>;

export const ConflictScenarioSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  baseContentId: z.string().min(1),
  events: z.array(MergeEventSchema).min(2)
});
export type ConflictScenario = z.infer<typeof ConflictScenarioSchema>;
