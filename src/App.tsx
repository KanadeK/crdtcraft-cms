import {
  Database,
  Download,
  FileArchive,
  GitMerge,
  HardDrive,
  Lock,
  RefreshCw,
  Save,
  ShieldCheck
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { IndexedDbSiteStore } from "./adapters/indexedDbStore";
import {
  buildFieldSources,
  buildTimeline,
  cloneDocument,
  createCrdtDocument,
  encodeDocument,
  materializeSite,
  mergeDocumentUpdates,
  recordFieldEdit
} from "./core/crdt";
import { exportAstroCollection, exportJson, exportMarkdown } from "./core/exporters";
import { decryptBackup, EncryptedBackup, encryptBackup } from "./core/backup";
import { applyFieldEdit } from "./core/content";
import { ContentItem, Site } from "./core/models";
import { getSampleTemplates, makeConflictScenarios } from "./core/samples";

const store = new IndexedDbSiteStore();
const templates = getSampleTemplates();

function summarizeFiles(files: { path: string; content: string }[]) {
  return {
    count: files.length,
    bytes: files.reduce((sum, file) => sum + new TextEncoder().encode(file.content).byteLength, 0),
    preview: files[0]?.content.slice(0, 520) ?? ""
  };
}

export function App() {
  const [site, setSite] = useState<Site>(templates[0]);
  const [selectedId, setSelectedId] = useState(templates[0].content[0].id);
  const [notice, setNotice] = useState("Loaded deterministic sample data.");
  const [timeline, setTimeline] = useState<ReturnType<typeof buildTimeline>>([]);
  const [sources, setSources] = useState<Record<string, Record<string, string>>>({});
  const [exportMode, setExportMode] = useState<"markdown" | "json" | "astro">("markdown");
  const [password, setPassword] = useState("correct horse battery");
  const [backup, setBackup] = useState<EncryptedBackup | undefined>();

  useEffect(() => {
    store
      .get(site.id)
      .then((stored) => {
        if (stored) {
          setSite(stored);
          setNotice("Loaded saved IndexedDB content for offline editing.");
        }
      })
      .catch((error: unknown) => setNotice(error instanceof Error ? error.message : "IndexedDB load failed"));
  }, []);

  const selected = useMemo(
    () => site.content.find((item) => item.id === selectedId) ?? site.content[0],
    [site, selectedId]
  );
  const exportFiles = useMemo(() => {
    if (exportMode === "json") return [exportJson(site)];
    if (exportMode === "astro") return exportAstroCollection(site);
    return exportMarkdown(site);
  }, [exportMode, site]);
  const exportSummary = useMemo(() => summarizeFiles(exportFiles), [exportFiles]);

  function switchTemplate(id: Site["id"]) {
    const next = templates.find((template) => template.id === id) ?? templates[0];
    setSite(next);
    setSelectedId(next.content[0].id);
    setTimeline([]);
    setSources({});
    setNotice(`Loaded ${next.name} sample template.`);
  }

  function editSelected(field: "title" | "summary" | "body" | "status", value: string) {
    const event = {
      id: `ui-${selected.id}-${field}-${Date.now()}`,
      contentId: selected.id,
      field,
      value,
      sessionId: "local-editor",
      label: `Local editor changed ${field}`,
      logicalClock: Date.now(),
      timestamp: new Date().toISOString()
    };
    setSite((current) => applyFieldEdit(current, event));
  }

  async function saveOffline() {
    await store.save(site);
    setNotice("Saved to IndexedDB. Refresh keeps this site available offline.");
  }

  async function loadOffline() {
    const stored = await store.get(site.id);
    if (!stored) {
      setNotice("No saved IndexedDB copy for this template yet.");
      return;
    }
    setSite(stored);
    setSelectedId(stored.content[0].id);
    setNotice("Reloaded content from IndexedDB.");
  }

  function runMergeDemo() {
    const scenario = makeConflictScenarios(site)[0];
    const base = createCrdtDocument(site);
    const browserA = cloneDocument(base);
    const browserB = cloneDocument(base);
    recordFieldEdit(browserA, scenario.events[0]);
    recordFieldEdit(browserB, scenario.events[1]);
    const merged = mergeDocumentUpdates(encodeDocument(browserB), encodeDocument(browserA));
    setSite(materializeSite(merged));
    setSelectedId(scenario.baseContentId);
    setTimeline(buildTimeline(merged));
    setSources(buildFieldSources(merged));
    setNotice("Merged two offline browser sessions with Yjs updates.");
  }

  async function createBackup() {
    const encrypted = await encryptBackup(site, password);
    setBackup(encrypted);
    setNotice(`Encrypted backup created (${encrypted.ciphertext.length} base64 chars).`);
  }

  async function restoreBackup() {
    if (!backup) {
      setNotice("Create an encrypted backup before restoring.");
      return;
    }
    const restored = await decryptBackup(backup, password);
    setSite(restored);
    setSelectedId(restored.content[0].id);
    setNotice("Encrypted backup restored and validated.");
  }

  return (
    <main className="app-shell" aria-label="CRDTCraft CMS workspace">
      <header className="topbar">
        <div>
          <p className="eyebrow">Local-first static-site CMS</p>
          <h1>CRDTCraft CMS</h1>
        </div>
        <p className="status-pill">
          <ShieldCheck size={18} aria-hidden="true" /> No telemetry
        </p>
      </header>

      <section className="workspace">
        <aside className="sidebar" aria-label="Site and content navigation">
          <label>
            Template
            <select value={site.id} onChange={(event) => switchTemplate(event.target.value)}>
              {templates.map((template) => (
                <option value={template.id} key={template.id}>
                  {template.name}
                </option>
              ))}
            </select>
          </label>
          <div className="toolbar">
            <button type="button" onClick={saveOffline} title="Save content to IndexedDB">
              <Save size={18} aria-hidden="true" /> Save
            </button>
            <button type="button" onClick={loadOffline} title="Load content from IndexedDB">
              <Database size={18} aria-hidden="true" /> Load
            </button>
          </div>
          <nav className="content-list">
            {site.content.map((item: ContentItem) => (
              <button
                type="button"
                className={item.id === selected.id ? "selected" : ""}
                key={item.id}
                onClick={() => setSelectedId(item.id)}
              >
                <span>{item.title}</span>
                <small>{item.kind}</small>
              </button>
            ))}
          </nav>
        </aside>

        <section className="editor" aria-label="Content editor">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Editor</p>
              <h2>{selected.title}</h2>
            </div>
            <button type="button" onClick={runMergeDemo} title="Run deterministic Yjs merge demo">
              <GitMerge size={18} aria-hidden="true" /> Merge demo
            </button>
          </div>
          <label>
            Title
            <input value={selected.title} onChange={(event) => editSelected("title", event.target.value)} />
          </label>
          <label>
            Summary
            <input value={selected.summary} onChange={(event) => editSelected("summary", event.target.value)} />
          </label>
          <label>
            Body
            <textarea value={selected.body} onChange={(event) => editSelected("body", event.target.value)} />
          </label>
          <label>
            Status
            <select value={selected.status} onChange={(event) => editSelected("status", event.target.value)}>
              <option value="draft">draft</option>
              <option value="review">review</option>
              <option value="published">published</option>
            </select>
          </label>
        </section>

        <aside className="review" aria-label="Merge, export, and backup tools">
          <section className="tool-section">
            <div className="section-heading compact">
              <h2>Merge Timeline</h2>
              <RefreshCw size={18} aria-hidden="true" />
            </div>
            <ol className="timeline">
              {timeline.length ? (
                timeline.map((event) => (
                  <li key={event.id}>
                    <strong>{event.field}</strong>
                    <span>{event.source}</span>
                    <p>{event.valuePreview}</p>
                  </li>
                ))
              ) : (
                <li>
                  <strong>Ready</strong>
                  <span>no merge yet</span>
                  <p>Run the merge demo to inspect field-level sources.</p>
                </li>
              )}
            </ol>
            <p className="source-line">Selected title source: {sources[selected.id]?.title ?? selected.sourceSession}</p>
          </section>

          <section className="tool-section">
            <div className="section-heading compact">
              <h2>Export</h2>
              <Download size={18} aria-hidden="true" />
            </div>
            <div className="segments" role="group" aria-label="Export format">
              {(["markdown", "json", "astro"] as const).map((mode) => (
                <button
                  type="button"
                  className={exportMode === mode ? "selected" : ""}
                  onClick={() => setExportMode(mode)}
                  key={mode}
                >
                  {mode}
                </button>
              ))}
            </div>
            <p>
              {exportSummary.count} files, {exportSummary.bytes} bytes
            </p>
            <pre>{exportSummary.preview}</pre>
          </section>

          <section className="tool-section">
            <div className="section-heading compact">
              <h2>Backup</h2>
              <Lock size={18} aria-hidden="true" />
            </div>
            <label>
              Password
              <input
                value={password}
                type="password"
                onChange={(event) => setPassword(event.target.value)}
                minLength={10}
              />
            </label>
            <div className="toolbar">
              <button type="button" onClick={createBackup} title="Encrypt a local backup">
                <FileArchive size={18} aria-hidden="true" /> Encrypt
              </button>
              <button type="button" onClick={restoreBackup} title="Restore encrypted backup">
                <HardDrive size={18} aria-hidden="true" /> Restore
              </button>
            </div>
          </section>
        </aside>
      </section>

      <p className="notice" role="status">
        {notice}
      </p>
    </main>
  );
}
