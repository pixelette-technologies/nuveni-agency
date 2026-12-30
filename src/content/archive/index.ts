/**
 * Intentionally empty.
 *
 * Nuveni Agency has no previous-site article corpus to migrate.
 *
 * The directory exists only so `npm run pix:check-sources` has an
 * `--archive src/content/archive` path to point at. The check fails outright
 * if that path does not
 * exist, and skips its archive-prose probe (rather than failing vacuously)
 * when the directory exists but holds no `*.ts` article files. This file is
 * named `index.ts` and is excluded from that scan for the same reason
 * `allowlist.mjs`/`allowlist.ts` and `types.ts` are: it is not an article.
 */
export {};
