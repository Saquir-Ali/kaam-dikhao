export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./src/styles/main.css",
  ],
  theme: {
    colors: {
      blue: {
        600: "rgb(37, 99, 235)",
        700: "rgb(29, 78, 216)",
      },
      gray: {
        50: "rgb(249, 250, 251)",
        600: "rgb(75, 85, 99)",
        900: "rgb(17, 24, 39)",
      },
      white: "rgb(255, 255, 255)",
    },
    extend: {
      opacity: {
        30: "0.3",
      },
    },
  },
  plugins: [],
};
