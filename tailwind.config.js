/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primaryColor: "#6366f1",
        secondaryColor: "#f43f5e",
        accent: "#10b981",
        background: "#f9fafb",
        texts: "#1e293b",
      },
    },
  },
  plugins: [],
  darkMode: "class",
};
