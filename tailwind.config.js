/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'fantasy-dark': '#1a1a2e',
        'fantasy-purple': '#16213e',
        'fantasy-blue': '#0f3460',
        'fantasy-accent': '#e94560',
        'fantasy-gold': '#ffd700',
      },
    },
  },
  plugins: [],
}
