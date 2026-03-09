/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
      'my-bg-color': 'oklch(30.2% 0.056 229.695)',
    },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
