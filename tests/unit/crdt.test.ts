import {
  buildFieldSources,
  buildTimeline,
  cloneDocument,
  createCrdtDocument,
  encodeDocument,
  materializeSite,
  mergeDocumentUpdates,
  recordFieldEdit
} from "../../src/core/crdt";
import * as Y from "yjs";
import { makeConflictScenarios, makeSampleSite } from "../../src/core/samples";

it("merges two browser sessions into a deterministic site", () => {
  const site = makeSampleSite("technical-blog");
  const scenario = makeConflictScenarios(site)[0];
  const base = createCrdtDocument(site);
  const browserA = cloneDocument(base);
  const browserB = cloneDocument(base);
  recordFieldEdit(browserA, scenario.events[0]);
  recordFieldEdit(browserB, scenario.events[1]);

  const merged = mergeDocumentUpdates(encodeDocument(browserA), encodeDocument(browserB));
  const materialized = materializeSite(merged);
  expect(materialized.content[0].title).toContain("field notes");
  expect(materialized.content[0].summary).toBe("A concise merged summary written while offline.");
  expect(buildTimeline(merged)).toHaveLength(2);
  expect(buildFieldSources(merged)[site.content[0].id].summary).toBe("browser-b");
});

it("reports empty timelines for malformed external Yjs documents", () => {
  const doc = new Y.Doc();
  expect(buildTimeline(doc)).toEqual([]);
  expect(buildFieldSources(doc)).toEqual({});
});
