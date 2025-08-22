/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
        colors: {
        primary: "#1DB954", // Spotify uses green, but we will change later
        dark: "#121212",
        lightDark: "#181818",
        accent: "#FF4D4D" // Example new accent color
      },
    },
  },
  plugins: [],
}
