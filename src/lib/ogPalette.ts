/**
 * Palette for the default Open Graph card (`src/app/opengraph-image.tsx`).
 *
 * `ImageResponse` / Satori cannot resolve CSS custom properties, so these are
 * the one place besides transactional email where brand colours are written as
 * literals. This file is the token gate's exemption; keep values in step with
 * the brand layer in `src/scss/globels/_tokens.scss`.
 */
export const ogPalette = {
  page: "#ffffff",
  wash: "#f2d7df",
  tint: "#fbf6f5",
  ink: "#1e1014",
  brand: "#b80f56",
  muted: "#4a3a3f"
} as const;
