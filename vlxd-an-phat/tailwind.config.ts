import type { Config } from "tailwindcss";

// Token theo Design System "VLXD An Phát" (project/tokens.json)
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1rem", lg: "2rem" }, screens: { "2xl": "1280px" } },
    extend: {
      colors: {
        brand: { 50: "#EEF4FC", 100: "#D6E5F8", 600: "#0A5CC2", 700: "#084A9E", 900: "#072B5C" },
        accent: { 50: "#FEF3E7", 500: "#F28C28", 600: "#D97615" },
        ink: { DEFAULT: "#0F1B2D", muted: "#4B5A6E" },
        surface: { 0: "#FFFFFF", 50: "#F5F7FA" },
        line: { DEFAULT: "#D9E0EA", strong: "#8593A6" },
        success: { 50: "#E8F5EE", 600: "#1E7F4F" },
        danger: { 50: "#FDECEA", 600: "#B42318" },
        warn: { 50: "#FFF8E1", 700: "#7A5A00" },
      },
      fontFamily: { sans: ["\"Be Vietnam Pro\"", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"] },
      borderRadius: { sm: "6px", md: "10px", lg: "16px" },
      boxShadow: { card: "0 1px 2px rgba(15,27,45,0.06), 0 4px 12px rgba(15,27,45,0.06)" },
    },
  },
  plugins: [],
};
export default config;
