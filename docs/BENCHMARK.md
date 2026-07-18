# Benchmark

Date: 2026-07-18

Machine: Windows local development environment, Node.js 24.18.0, npm 11.16.0.

Data set:

- Two deterministic templates.
- Sixteen total content entries.
- Four intentional conflict scenarios.
- Markdown, JSON, and Astro export verification.

Measured gates:

| Command | Result |
| --- | --- |
| `npm run test` | 14 tests passed in about 3 seconds |
| `npm run build` | production Vite build completed in about 1 second |
| `npm run test:e2e` | 6 browser checks passed on desktop and mobile profiles |
| `npm run verify:astro` | exported sample content built as an Astro content collection |

The MVP data size is intentionally small but exercises the core state transitions, merge
timeline, browser persistence, backup encryption, and export transforms.
