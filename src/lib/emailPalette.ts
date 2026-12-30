/**
 * The transactional email palette.
 *
 * HTML email cannot read CSS custom properties, so these literals stay in
 * step with the Nuveni brand layer in src/scss/globels/_tokens.scss.
 */
export const emailPalette = {
  pageBg: "#1E1014",
  headerBg: "#2C0714",
  cardBg: "#2C0714",
  panelBg: "#1E1014",
  border: "#4A1A2A",
  pillBg: "#4A1B2A",
  pillText: "#F2D7DF",
  heading: "#FBF6F5",
  body: "#FBF6F5",
  muted: "#F2D7DF",
  link: "#B80F56"
} as const;
