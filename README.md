# CRDTCraft CMS

[![CI](https://github.com/KanadeK/crdtcraft-cms/actions/workflows/ci.yml/badge.svg)](https://github.com/KanadeK/crdtcraft-cms/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Release](https://img.shields.io/github/v/release/KanadeK/crdtcraft-cms?include_prereleases=false)](https://github.com/KanadeK/crdtcraft-cms/releases)

CRDTCraft CMS is a local-first static-site CMS: edit content offline in the browser,
review deterministic CRDT merges, keep encrypted backups, and export Markdown, JSON, or
Astro content collections without running a traditional backend.

![CRDTCraft CMS screenshot](docs/screenshot.svg)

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

## Documentation

- [中文 README](README.zh-CN.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Privacy and Security](docs/PRIVACY_AND_SECURITY.md)
- [Competitor scan](docs/COMPETITOR_SCAN.md)
- [Release checklist](docs/RELEASE_CHECKLIST.md)

## Non-goals

- No hosted multi-tenant CMS service.
- No server-authoritative database.
- No telemetry, analytics beacon, or remote account requirement.

## License

MIT
