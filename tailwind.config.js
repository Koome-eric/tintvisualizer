/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        onyx: "#07080b",
        charcoal: "#121319",
        graphite: "#1b1d26",
        steel: "#2a2d3a",
        chrome: "#c7ccd8",
        volt: "#3d7bff",
        voltdim: "#1e3a80",
        amber: "#ff9d3d",
        mist: "#8b90a3",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "radial-fade":
          "radial-gradient(circle at 50% 0%, rgba(61,123,255,0.16), rgba(7,8,11,0) 60%)",
        "chrome-line":
          "linear-gradient(90deg, rgba(199,204,216,0) 0%, rgba(199,204,216,0.9) 50%, rgba(199,204,216,0) 100%)",
      },
      boxShadow: {
        glass: "0 8px 32px rgba(0,0,0,0.45)",
        volt: "0 0 24px rgba(61,123,255,0.35)",
      },
      backdropBlur: {
        xs: "2px",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        shimmer: "shimmer 2.5s linear infinite",
      },
    },
  },
  plugins: [],
};
