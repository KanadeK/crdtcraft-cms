# Architecture

CRDTCraft CMS separates domain logic from adapters and UI.

- `src/core/` owns schemas, content operations, CRDT merge logic, export transforms,
  deterministic samples, and backup encryption.
- `src/adapters/` owns IndexedDB persistence and file/package adapters.
- `src/features/` owns React feature surfaces wired to the core.
- `tests/` verifies core behavior, adapters, UI flows, and browser E2E paths.

The browser app uses IndexedDB as the default persistence boundary. Yjs documents are
created in the core layer, encoded as update payloads, and merged without network access.
Exports are pure transformations from validated site state to Markdown, JSON, and Astro
collection files.
