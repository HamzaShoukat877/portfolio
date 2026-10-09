import type { Config } from "tailwindcss";
const c = (v: string) => `rgb(var(--${v}) / <alpha-value>)`;
export default {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}"],
  theme: { extend: { colors: { bg: c("bg"), fg: c("fg"), surface: c("surface"), acc: c("acc"), acc2: c("acc2") } } },
  plugins: [],
} satisfies Config;
