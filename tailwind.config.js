/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          maroon: "#7B1E1E",
          maroonDark: "#611717",
          gold: "#F5B400",
          goldDark: "#D99E00",
          cream: "#FAF9F6",
        },
        ink: "#292524",
        muted: "#78716C",
        border: "#E7E5E4",
      },
      fontFamily: {
        display: ["'Sora'", "'Inter'", "sans-serif"],
        "mono-em": ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        bento: "0 1px 2px rgba(0,0,0,0.04), 0 8px 24px rgba(0,0,0,0.04)",
        "bento-hover": "0 4px 8px rgba(0,0,0,0.06), 0 16px 32px rgba(0,0,0,0.08)",
      },
    },
  },
  plugins: [],
};
