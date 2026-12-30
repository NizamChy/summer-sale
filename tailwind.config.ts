import type { Config } from "tailwindcss";

// Taken from the beach picture: sun, parasol and sea.
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#16325c", soft: "#4c6386" },
        sun: { DEFAULT: "#ffd21f", tint: "#fff3bf" },
        parasol: "#c4148f",
        sea: "#dff1fd",
      },
      fontFamily: { sans: ["Fredoka Variable", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
} satisfies Config;
