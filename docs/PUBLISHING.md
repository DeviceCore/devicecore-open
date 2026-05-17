# Package Publishing Checklist

- Run `pnpm install`, `pnpm typecheck`, `pnpm test`, `pnpm build`, `pnpm lint`, and `pnpm format`.
- Run `npm pack --dry-run --json` for `@devicecore/core`, `@devicecore/react`, and `@devicecore/frames-free`.
- Confirm `@devicecore/frames-free` includes only the small free `assets/free` placeholder set plus package code.
- Confirm placeholders remain `releaseEligible: false`.
- Confirm unavailable variants resolve to `undefined`.
