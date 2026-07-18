# Contributing

Thanks for improving CRDTCraft CMS. Please run the full local gate before opening a PR:

```bash
npm ci
npm run verify
npm run test:e2e
npm run package
```

Contributions should keep core domain logic testable without the UI and should not add
telemetry or remote services without a privacy review.
