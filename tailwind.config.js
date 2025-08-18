/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [
    function ({ addComponents }) {
      addComponents({
        ".primaryButton": {
          padding: "0.5rem 0.75rem",
          borderRadius: "0.375rem",
          border: "none",
          outline: "none",
          backgroundColor: "#7c3aed",
          color: "white",
          fontWeight: "600",
          fontSize: "0.875rem",

          "&:hover": {
            backgroundColor: "#5b21b6",
          },
          "&:active": {
            backgroundColor: "#8b5cf6",
          },
        },
      });
    },
  ],
  darkMode: "class",
};
