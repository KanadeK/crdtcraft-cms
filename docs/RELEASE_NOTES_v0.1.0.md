# CRDTCraft CMS v0.1.0

Initial release of a local-first static-site CMS for offline content editing and portable
publishing.

Highlights:

- Browser IndexedDB persistence for articles, pages, tags, and media metadata.
- Deterministic Yjs merge demo across two offline browser sessions.
- Field-level merge timeline and source attribution.
- Markdown, JSON, and Astro content collection exports.
- AES-GCM encrypted backup export and restore.
- Two committed sample sites with sixteen synthetic entries and four conflict scenarios.
- Vitest coverage, Playwright E2E, real Astro export build verification, CI, Pages, and
  release packaging workflows.

Known limits:

- No hosted account system or remote sync adapter in this release.
- Media files are represented as metadata fixtures rather than binary asset uploads.
- The Markdown editor is textarea-based while the core workflows are stabilized.
