# AGENTS.md

## Before pushing

Run the same checks as `.github/workflows/pages.yml` and fix any failures before pushing:

```bash
npx prettier --check .
npm run check
npm run build
npm run links
```

- If untracked local directories (e.g. `.claude/`, `.github/`) cause unrelated Prettier warnings, run `npx prettier --check <changed-files>` instead of reformatting unrelated files.
- Use `npx prettier --write <changed-files>` to fix formatting issues.

## Latest release data

`src/data/release.json` is the build-time fallback, while `src/scripts/packages.ts` fetches the latest GitHub release at runtime. When displaying release fields (version, date, release notes link, asset URLs) on pages:

- Include the field in the embedded `#release` JSON in `src/layouts/Base.astro`.
- Update the matching DOM elements in `apply()` in `src/scripts/packages.ts`.
- Keep the `sessionStorage` cache check in `newest()` aligned with any newly required field so stale entries re-fetch cleanly.
