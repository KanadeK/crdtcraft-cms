# CRDTCraft CMS

[![CI](https://github.com/KanadeK/crdtcraft-cms/actions/workflows/ci.yml/badge.svg)](https://github.com/KanadeK/crdtcraft-cms/actions/workflows/ci.yml)
[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](LICENSE)
[![Release](https://img.shields.io/github/v/release/KanadeK/crdtcraft-cms?include_prereleases=false)](https://github.com/KanadeK/crdtcraft-cms/releases)

CRDTCraft CMS is a local-first static-site CMS: edit content offline in the browser,
review deterministic CRDT merges, keep encrypted backups, and export Markdown, JSON, or
Astro content collections without running a traditional backend.

![CRDTCraft CMS screenshot](docs/screenshot.png)

Core values:

- Offline-first editing for posts, pages, tags, and media metadata.
- Field-level CRDT merge review with a visible timeline.
- Portable Markdown, JSON, encrypted backup, and Astro exports.

```bash
npm ci
npm run dev
```

Status: `v0.1.0`.

## Quick Example

Input: two offline sessions edit the same article title and body.

Output: CRDTCraft CMS imports both Yjs updates, converges to a deterministic document,
shows the source session for each changed field, and exports the result as:

```markdown
---
title: Edge Notes for Offline Publishing
tags:
  - local-first
  - astro
---

Merged body content...
```

## Privacy Boundary

CRDTCraft CMS stores draft content in the browser's IndexedDB by default. It has no
telemetry and ships no network sync adapter in `v0.1.0`; exported backups can be encrypted
with Web Crypto before they leave the device.

## Commands

```bash
npm ci
npm run lint
npm run typecheck
npm run test:coverage
npm run test:e2e
npm run build
npm run package
make verify
make demo
make package
make release-check
```

## Features

- Manage articles, pages, tags, and media metadata in browser IndexedDB.
- Demonstrate two offline browser sessions converging through Yjs updates.
- Review conflict timelines with field-level session attribution.
- Export Markdown, JSON, and Astro content collections.
- Encrypt and restore local backups with AES-GCM through Web Crypto.

## Architecture

The domain core is UI-independent and testable without network access. React calls the
same core functions used by scripts and tests, while adapters handle IndexedDB persistence
and export bundling. See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Interface

The web workspace contains three operational areas:

- Site navigation: switch deterministic templates, save to IndexedDB, load offline state.
- Editor: edit title, summary, body, and status for validated content entries.
- Review tools: run the CRDT merge demo, preview exports, encrypt and restore backups.

## CLI and API

CRDTCraft CMS does not ship a separate binary in `v0.1.0`; the public API is the TypeScript
core in `src/core/` and repository scripts:

- `npm run demo` writes real Markdown, JSON, Astro files, and a manifest to `dist-demo/`.
- `npm run verify:astro` exports sample data and runs a real Astro static build.
- `npm run package` builds the app and writes release archives to `dist-release/`.

## Sample Data

`examples/technical-blog/` and `examples/product-docs/` each contain a committed `site.json`
with eight synthetic entries and `conflicts.json` with two intentional merge scenarios.
All sample content is synthetic and MIT licensed with this repository.

## Testing

The current suite covers validation, state changes, Yjs merging, exports, encrypted backup
failure paths, IndexedDB persistence, UI behavior, E2E desktop/mobile flows, and Astro export
build compatibility. Coverage thresholds are enforced for core and adapter source.

## Privacy and Security

Default operation is local-only. The app has no telemetry, does not include a sync adapter,
and only exports user content after an explicit action. Encrypted backups protect exported
archives at rest; see [docs/PRIVACY_AND_SECURITY.md](docs/PRIVACY_AND_SECURITY.md).

## Competitor Difference

Public repository sampling did not find an active same-name and highly isomorphic project.
Adjacent tools tend to be Git-backed CMSs, desktop static CMSs, note apps, or collaboration
stacks. CRDTCraft CMS focuses on browser-local draft storage, deterministic CRDT merge
review, field-source timelines, encrypted backup, and portable static-site export.

## Roadmap

- Optional Git working tree adapter for explicit import/export.
- Rich Markdown editor commands and keyboard shortcuts.
- Multi-file media export and checksum verification UI.
- Pluggable sync adapters that preserve the no-telemetry default.

## FAQ

**Does it require an account?** No. `v0.1.0` runs locally in the browser.

**Does it replace Astro?** No. It exports content collections that Astro can build.

**Can it sync online?** Not yet. The MVP demonstrates deterministic local CRDT merging.

## Documentation

- [中文 README](README.zh-CN.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Privacy and Security](docs/PRIVACY_AND_SECURITY.md)
- [Competitor scan](docs/COMPETITOR_SCAN.md)
- [Release checklist](docs/RELEASE_CHECKLIST.md)
- [Benchmark](docs/BENCHMARK.md)

## Non-goals

- No hosted multi-tenant CMS service.
- No server-authoritative database.
- No telemetry, analytics beacon, or remote account requirement.

## License

MITNC-1.0
