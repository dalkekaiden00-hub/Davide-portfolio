export const colors = {
  // Black Box theme: starts dark, progressively reveals light/color
  bg: {
    primary: "#050505",
    secondary: "#0a0a0a",
    tertiary: "#111111",
    card: "#0d0d0d",
    cardHover: "#161616",
  },
  text: {
    primary: "#f5f5f5",
    secondary: "#a0a0a0",
    muted: "#666666",
    accent: "#c8f542", // lime-green accent — stands out on black
  },
  accent: {
    primary: "#c8f542",
    secondary: "#42f5a7",
    glow: "rgba(200, 245, 66, 0.15)",
  },
  border: {
    subtle: "rgba(255, 255, 255, 0.06)",
    hover: "rgba(255, 255, 255, 0.12)",
    accent: "rgba(200, 245, 66, 0.3)",
  },
} as const;
