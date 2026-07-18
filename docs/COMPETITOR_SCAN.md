# Competitor Scan

Scan date: 2026-07-18.

Required `gh search repos` commands were attempted first for exact name, exact slug, and
core keywords. GitHub returned an API search rate-limit error for authenticated user
`KanadeK` at 2026-07-18 04:39 UTC, so the scan continued with web-indexed GitHub and
project pages. No active exact-name project for `CRDTCraft CMS` or exact slug
`crdtcraft-cms` was found in the accessible results, so the project keeps the default name.

The public repository sample did not find an active same-name and highly isomorphic
project. It did find adjacent tools, so CRDTCraft CMS differentiates around a browser-only
local-first CMS, deterministic Yjs merge review, field-source timelines, encrypted backup,
and Astro/common Markdown export.

| Project | URL | Stars observed | Updated observed | Main function | Overlap | Differentiation |
| --- | --- | ---: | --- | --- | --- | --- |
| Decap CMS | https://github.com/decaporg/decap-cms | 19.2k | Latest release Jun 15, 2026 | Git-based CMS for static generators | Static-site CMS, Markdown editing | Requires Git/provider workflow; CRDTCraft is browser-local with CRDT merge simulation and encrypted backup |
| TinaCMS | https://github.com/tinacms/tinacms | 13.4k | Crawled last month; releases active | Git-backed headless CMS with Markdown/MDX and visual editing | Markdown CMS, content modeling | Uses GraphQL/Git workflow; CRDTCraft targets no-backend offline editing and export |
| Pages CMS | https://github.com/hunvreus/pagescms | 3.8k | Latest release Jun 8, 2026 | CMS for editing content and media in GitHub repositories | Static-site CMS, Astro support | GitHub app/database oriented; CRDTCraft keeps all draft state local before export |
| Keystatic | https://github.com/Thinkmill/keystatic | 2.2k | Active project page | TypeScript CMS for Markdown/YAML/JSON content | Local/Git content editing | Strong framework integration; CRDTCraft adds explicit CRDT conflict review and encrypted backups |
| Publii | https://github.com/GetPublii/Publii | 7.2k | Latest Apr 24, 2026 | Desktop static CMS for SEO-focused sites | Offline static-site publishing | Desktop app and theme publishing; CRDTCraft is browser-based and CRDT-centered |
| Epicenter | https://github.com/epicenter-md/epicenter | Not available in result | Crawled last month | Local-first apps with Yjs, SQLite, Markdown materialization | Local-first CRDT Markdown architecture | Ecosystem/workspace platform; CRDTCraft is a focused CMS with Astro export |
| Laverna | https://github.com/Laverna/laverna | Not available in result | Crawled 7 months ago | Browser Markdown notes with IndexedDB and encryption | IndexedDB, offline, encrypted Markdown content | Notes app rather than CMS/export pipeline |
| NoteLoom | https://noteloom.cc/ | Not a GitHub result | Crawled 2026-07-18 | Browser Markdown editor over local files | Local-first Markdown editing | File editor rather than CMS with content models and merge review |
| CollabMD | https://collabmd.dev/ | Not available in result | Crawled 3 days ago | Collaborative Markdown editing via CRDTs | Yjs/CRDT Markdown collaboration | Collaboration stack with daemon/permissions; CRDTCraft is offline CMS and export tool |
| Noteriv | https://github.com/thejacedev/Noteriv | Not available in result | Crawled 2 months ago | Markdown editor with graph view, plugins, sync, Yjs collaboration | Local Markdown and Yjs collaboration | Knowledge editor rather than static-site CMS |
| MkDocs | https://github.com/mkdocs/mkdocs | 22.1k | Latest Aug 30, 2024 | Markdown documentation static-site generator | Markdown-to-site output | Generator only; CRDTCraft exports content for generators |
| Cecil | https://github.com/Cecilapp/Cecil | Not available in result | Crawled last month | Markdown/Twig static-site generator | Static-site Markdown publishing | Generator only; CRDTCraft is the editing and merge layer |

Decision: keep `CRDTCraft CMS` and `crdtcraft-cms`.
