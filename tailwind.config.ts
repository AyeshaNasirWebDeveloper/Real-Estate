import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#14171a",
          2: "#1c2024",
          3: "#23282d",
        },
        bone: {
          DEFAULT: "#efe9de",
          dim: "#efe9de99",
        },
        limestone: "#ddd2bd",
        brass: {
          DEFAULT: "#b4915a",
          bright: "#d4b078",
        },
        slate: "#5b6067",
        ember: "#7c4430",
        line: "rgba(239,233,222,0.14)",
        "line-dark": "rgba(20,23,26,0.12)",
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-plex)", "monospace"],
      },
      maxWidth: {
        wrap: "1280px",
      },
    },
  },
  plugins: [],
};
export default config;
