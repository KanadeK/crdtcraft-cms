import {
  ContentItem,
  ContentItemSchema,
  EditableField,
  MergeEvent,
  Site,
  SiteSchema
} from "./models";

export function validateSite(input: unknown): Site {
  return SiteSchema.parse(input);
}

export function slugify(input: string): string {
  const slug = input
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || "untitled";
}

export function getContent(site: Site, id: string): ContentItem {
  const item = site.content.find((entry) => entry.id === id);
  if (!item) throw new Error(`Content item not found: ${id}`);
  return item;
}

export function upsertContent(site: Site, item: ContentItem): Site {
  const parsed = ContentItemSchema.parse(item);
  const existing = site.content.findIndex((entry) => entry.id === parsed.id);
  const content =
    existing >= 0
      ? site.content.map((entry) => (entry.id === parsed.id ? parsed : entry))
      : [...site.content, parsed];
  return validateSite({ ...site, content });
}

export function applyFieldEdit(site: Site, event: MergeEvent): Site {
  const content = site.content.map((item) => {
    if (item.id !== event.contentId) return item;
    const next = { ...item, [event.field]: event.value, updatedAt: event.timestamp, sourceSession: event.sessionId };
    return ContentItemSchema.parse(next);
  });
  return validateSite({ ...site, content });
}

export function applyFieldEdits(site: Site, events: MergeEvent[]): Site {
  const sorted = [...events].sort(compareMergeEvents);
  return sorted.reduce((current, event) => applyFieldEdit(current, event), site);
}

export function compareMergeEvents(left: MergeEvent, right: MergeEvent): number {
  if (left.contentId !== right.contentId) return left.contentId.localeCompare(right.contentId);
  if (left.field !== right.field) return left.field.localeCompare(right.field);
  if (left.logicalClock !== right.logicalClock) return left.logicalClock - right.logicalClock;
  if (left.timestamp !== right.timestamp) return left.timestamp.localeCompare(right.timestamp);
  return left.sessionId.localeCompare(right.sessionId);
}

export function findFieldSource(events: MergeEvent[], contentId: string, field: EditableField): MergeEvent | undefined {
  return [...events]
    .filter((event) => event.contentId === contentId && event.field === field)
    .sort(compareMergeEvents)
    .at(-1);
}

export function contentByTag(site: Site, tagId: string): ContentItem[] {
  return site.content.filter((item) => item.tags.includes(tagId));
}

export function detectSensitiveText(text: string): string[] {
  const patterns = [
    /gh[pousr]_[A-Za-z0-9_]{20,}/g,
    /sk-[A-Za-z0-9]{20,}/g,
    /(?:password|secret|api[_-]?key)\s*[:=]\s*['"]?[^'"\s]+/gi
  ];
  return patterns.flatMap((pattern) => text.match(pattern) ?? []);
}
