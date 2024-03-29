/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "cf-light": "#FFFFFF",
        "cf-dark": "#211F1F",
        "cf-gray-200": "#525252",
        "cf-gray-500": "#404040",
        "cf-gray-800": "#2D2A2A",
      }
    },
  },
  screens: { 'md': '767px', },
  plugins: [],
}

