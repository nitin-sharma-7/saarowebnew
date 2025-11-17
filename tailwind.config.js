// tailwind.config.js
export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        brand: {
          primary: "#8F6CB4", // Saaro purple
          accent: "#2F5AE0", // Saaro blue
        },
      },
      rotate: {
        4: "4deg",
        5: "5deg",
        6: "6deg",
        7: "7deg",
        8: "8deg",
        10: "10deg",
      },
      fontFamily: {
        dm: ['"DM Sans"', 'sans-serif'],
      },
    },
  },
  darkMode: "media",
  plugins: [],
};
