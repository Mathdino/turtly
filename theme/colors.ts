/**
 * Design system color tokens.
 * Use these in StyleSheet.create() for exception components (SafeAreaView, etc.)
 * For NativeWind class names, refer to tailwind.config.js extensions.
 *
 * Tailwind class equivalents:
 *   brand.purple      → bg-brand-purple / text-brand-purple
 *   brand.deepPurple  → bg-brand-deep-purple / text-brand-deep-purple
 *   brand.blue        → bg-brand-blue / text-brand-blue
 *   brand.green       → bg-brand-green / text-brand-green
 *   semantic.success  → bg-semantic-success / text-semantic-success
 *   semantic.warning  → bg-semantic-warning / text-semantic-warning
 *   semantic.streak   → bg-semantic-streak / text-semantic-streak
 *   semantic.error    → bg-semantic-error / text-semantic-error
 *   semantic.info     → bg-semantic-info / text-semantic-info
 *   neutral.primary   → text-neutral-primary
 *   neutral.secondary → text-neutral-secondary
 *   neutral.border    → border-neutral-border
 *   neutral.surface   → bg-neutral-surface
 *   neutral.bg        → bg-neutral-bg
 */

export const colors = {
  brand: {
    purple: "#6C4EF5",
    deepPurple: "#5B3BF6",
    blue: "#4D88FF",
    green: "#21C16B",
  },
  semantic: {
    success: "#21C16B",
    warning: "#FFCB00",
    streak: "#FF8A00",
    error: "#FF4D4F",
    info: "#4D88FF",
  },
  neutral: {
    primary: "#001328",
    secondary: "#6B7280",
    border: "#E5E7EB",
    surface: "#F6F7FB",
    bg: "#FFFFFF",
  },
} as const;

export type Colors = typeof colors;
