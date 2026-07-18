# Release Checklist

- Confirm `gh auth status` shows `KanadeK`.
- Set local Git author to `KanadeK <121669563+KanadeK@users.noreply.github.com>`.
- Run `npm ci`.
- Run `npm run lint && npm run typecheck && npm run test:coverage && npm run test:e2e && npm run build`.
- Run `npm run package`.
- Run `make verify`, `make demo`, `make package`, and `make release-check`.
- Confirm `git diff --check` and `git status --short`.
- Confirm no secrets, `node_modules`, coverage, local cache, or private data are staged.
- Push `main` only after all local gates pass.
- Wait for CI and Pages deployment to finish successfully.
- Create `v0.1.0` release only after Pages and online smoke checks pass.
