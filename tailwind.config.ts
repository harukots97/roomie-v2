import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
      },
      colors: {
        canvas: "#f6f5f3",
        ink: "#111111",
        "ink-900": "#222222",
        "ink-800": "#333333",
        "surface-white": "#ffffff",
        "surface-soft": "#fbfaf9",
        "surface-dark": "#272625",
        "on-dark": "#ffffff",
        hairline: "#dddddd",
        "hairline-soft": "#cccccc",
        "neutral-light": "#c8c8c8",
        "accent-cyan": "#00bbff",
        "accent-blue": "#328efa",
        "accent-blue-deep": "#1082ec",
        "accent-blue-light": "#95d1fd",
        "accent-yellow": "#fbc768",
        "accent-orange": "#e16540",
        "accent-red": "#af051e",
        "accent-pink": "#ffd7f0",
      },
      fontSize: {
        display: ["56px", { lineHeight: "1.0", letterSpacing: "-2.8px" }],
        "display-sm": ["40px", { lineHeight: "1.02", letterSpacing: "-2px" }],
        "title-lg": ["36px", { lineHeight: "1.1", letterSpacing: "-1.08px" }],
        "title-md": ["28px", { lineHeight: "1.1", letterSpacing: "-0.48px" }],
        "title-sm": ["24px", { lineHeight: "1.1", letterSpacing: "-0.48px" }],
        body: ["20px", { lineHeight: "1.3", letterSpacing: "-0.4px" }],
        btn: ["14px", { lineHeight: "1.0", letterSpacing: "0" }],
      },
      borderRadius: {
        xs: "3px",
        sm: "4px",
        md: "6px",
        lg: "8px",
        xl: "12px",
        xxl: "16px",
        pill: "22px",
      },
      boxShadow: {
        hairline: "inset 0 0 0 1px rgba(17,17,17,0.05)",
        mockup:
          "0 26px 60px -6px rgba(17,17,17,0.12), 0 28px 28px -14px rgba(17,17,17,0.12), 0 6px 6px -3px rgba(17,17,17,0.12), 0 1px 1px -0.5px rgba(17,17,17,0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
