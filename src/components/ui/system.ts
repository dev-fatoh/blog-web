
import { createSystem, defaultConfig } from "@chakra-ui/react";

export const system = createSystem(defaultConfig, {
  theme: {
    tokens: {
      fonts: {
        // Roboto comes from next/font in layout.tsx and is inherited.
        body: { value: "inherit" },
        heading: { value: "inherit" },
      },
      radii: {
        sheet: { value: "6px" },
        rule: { value: "99px" },
      },
      shadows: {
        md: { value: "0 4px 24px var(--shadow)" },
      },
      colors: {
        /* terracotta accent scale — fallback for Chakra components that want a
           full palette (colorPalette="brand"). The semantic tokens below are
           what actually drives the UI, and those read the CSS variables. */
        brand: {
          50: { value: "#fdf3ef" },
          100: { value: "#fae1d9" },
          200: { value: "#f3c3b3" },
          300: { value: "#e99f88" },
          400: { value: "#dc7a5e" },
          500: { value: "#c9563a" },
          600: { value: "#9c3f2b" },
          700: { value: "#7d3222" },
          800: { value: "#5f261a" },
          900: { value: "#421a12" },
          950: { value: "#2a110c" },
        },
      },
    },
    semanticTokens: {
      colors: {
        bg: {
          DEFAULT: { value: "var(--bg)" },
          subtle: { value: "var(--bg-soft)" },
          muted: { value: "var(--bg-soft)" },
          emphasized: { value: "var(--input-bg)" },
          panel: { value: "var(--card-bg)" },
          inverted: { value: "var(--text)" },
        },
        fg: {
          DEFAULT: { value: "var(--text)" },
          muted: { value: "var(--text-soft)" },
          subtle: { value: "var(--text-soft)" },
          inverted: { value: "var(--bg)" },
          error: { value: "var(--error)" },
        },
        border: {
          DEFAULT: { value: "var(--border)" },
          muted: { value: "var(--border)" },
          subtle: { value: "var(--border)" },
          emphasized: { value: "var(--border)" },
        },
        brand: {
          solid: { value: "var(--btn)" },
          contrast: { value: "var(--btn-text)" },
          fg: { value: "var(--btn)" },
          subtle: { value: "var(--bg-soft)" },
          muted: { value: "var(--bg-soft)" },
          emphasized: { value: "var(--btn-hover)" },
          focusRing: { value: "var(--btn)" },
          border: { value: "var(--btn)" },
        },
        /* the stamp sheet and its rules */
        sheet: {
          DEFAULT: { value: "var(--sheet)" },
          line: { value: "var(--border)" },
        },
      },
    },
  },
});
