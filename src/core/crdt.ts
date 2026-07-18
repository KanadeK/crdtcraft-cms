import * as Y from "yjs";
import { applyFieldEdits, compareMergeEvents, validateSite } from "./content";
import { MergeEvent, MergeEventSchema, Site } from "./models";

const BASE_SITE = "baseSite";
const EVENTS = "events";

export type CodedUpdate = Uint8Array;

export function createCrdtDocument(site: Site): Y.Doc {
  const doc = new Y.Doc();
  const root = doc.getMap<unknown>("crdtcraft");
  root.set(BASE_SITE, validateSite(site));
  root.set(EVENTS, new Y.Array<MergeEvent>());
  return doc;
}

export function cloneDocument(doc: Y.Doc): Y.Doc {
  const next = new Y.Doc();
  Y.applyUpdate(next, Y.encodeStateAsUpdate(doc));
  return next;
}

export function recordFieldEdit(doc: Y.Doc, event: MergeEvent): void {
  const parsed = MergeEventSchema.parse(event);
  const root = doc.getMap<unknown>("crdtcraft");
  const events = root.get(EVENTS);
  if (!(events instanceof Y.Array)) throw new Error("CRDT document is missing its event log");
  doc.transact(() => {
    events.push([parsed]);
  }, parsed.sessionId);
}

export function encodeDocument(doc: Y.Doc): CodedUpdate {
  return Y.encodeStateAsUpdate(doc);
}

export function mergeDocumentUpdates(...updates: CodedUpdate[]): Y.Doc {
  const merged = new Y.Doc();
  for (const update of updates) Y.applyUpdate(merged, update);
  return merged;
}

export function readMergeEvents(doc: Y.Doc): MergeEvent[] {
  const root = doc.getMap<unknown>("crdtcraft");
  const events = root.get(EVENTS);
  if (!(events instanceof Y.Array)) return [];
  return events.toArray().map((event) => MergeEventSchema.parse(event)).sort(compareMergeEvents);
}

export function materializeSite(doc: Y.Doc): Site {
  const root = doc.getMap<unknown>("crdtcraft");
  const base = validateSite(root.get(BASE_SITE));
  return applyFieldEdits(base, readMergeEvents(doc));
}

export function buildTimeline(doc: Y.Doc) {
  return readMergeEvents(doc).map((event) => ({
    id: event.id,
    contentId: event.contentId,
    field: event.field,
    source: event.sessionId,
    label: event.label,
    timestamp: event.timestamp,
    valuePreview: Array.isArray(event.value) ? event.value.join(", ") : event.value.slice(0, 96)
  }));
}

export function buildFieldSources(doc: Y.Doc): Record<string, Record<string, string>> {
  const sources: Record<string, Record<string, string>> = {};
  for (const event of readMergeEvents(doc)) {
    sources[event.contentId] ??= {};
    sources[event.contentId][event.field] = event.sessionId;
  }
  return sources;
}
