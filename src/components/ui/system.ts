import { createSystem, defaultConfig } from "@chakra-ui/react"

export const system = createSystem(defaultConfig, {
  theme: {
    tokens: {
      fonts: {
        body: { value: "inherit" },
        heading: { value: "inherit" },
      },
      shadows: {
        md: { value: "0 4px 24px var(--shadow)" },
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
      },
    },
  },
})
