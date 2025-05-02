export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
    // "./src/styles/main.css",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#00FFFF", // Cyan
        secondary: "#A0AEC0", // Grey
        background: "#0D1117", // Dark background
      },
    },
    plugins: [],
  },
};
