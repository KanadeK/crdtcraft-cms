# Privacy and Security

CRDTCraft CMS defaults to local-only storage. Draft content stays in IndexedDB until the
user explicitly exports it.

Security controls in `v0.1.0`:

- No telemetry or analytics calls.
- AES-GCM encrypted backup export using Web Crypto.
- Zod validation on imported sites and backups.
- Secret scanning in local release checks and GitHub Actions.
- GitHub Pages deploys only the generated demo build and sample data.

Known boundary: encrypted backups protect exported archives at rest, but the browser session
itself can still be inspected by someone with local machine access.
