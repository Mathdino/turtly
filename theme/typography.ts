/**
 * Design system typography tokens.
 * Use these in StyleSheet.create() for exception components.
 *
 * Font family names match the keys registered in useFonts() in app/_layout.tsx.
 *
 * Tailwind class equivalents:
 *   fontFamily.regular   → font-poppins
 *   fontFamily.medium    → font-poppins-medium
 *   fontFamily.semiBold  → font-poppins-semibold
 *   fontFamily.bold      → font-poppins-bold
 *
 * Typography scale Tailwind classes:
 *   text-h1, text-h2, text-h3, text-h4
 *   text-body-lg, text-body-md, text-body-sm, text-caption
 *
 * Combined BEM utilities in global.css:
 *   .text--h1 through .text--caption
 */

export const fontFamily = {
  regular: "Poppins-Regular",
  medium: "Poppins-Medium",
  semiBold: "Poppins-SemiBold",
  bold: "Poppins-Bold",
} as const;

/** Font sizes in points (matches Tailwind fontSize config) */
export const fontSize = {
  h1: 32,
  h2: 24,
  h3: 20,
  h4: 16,
  bodyLg: 16,
  bodyMd: 14,
  bodySm: 13,
  caption: 11,
} as const;

/**
 * Line heights in points.
 * Calculated from the design ratios:
 *   h1: 32 × 1.2 = 38   h2: 24 × 1.3 = 31   h3: 20 × 1.3 = 26
 *   h4: 16 × 1.4 = 22   body-lg: 16 × 1.6 = 26
 *   body-md: 14 × 1.6 = 22   body-sm: 13 × 1.6 = 21
 *   caption: 11 × 1.4 = 15
 */
export const lineHeight = {
  h1: 38,
  h2: 31,
  h3: 26,
  h4: 22,
  bodyLg: 26,
  bodyMd: 22,
  bodySm: 21,
  caption: 15,
} as const;

export const fontWeight = {
  regular: "400" as const,
  medium: "500" as const,
  semiBold: "600" as const,
  bold: "700" as const,
};

export type FontFamily = typeof fontFamily;
export type FontSize = typeof fontSize;
export type LineHeight = typeof lineHeight;
