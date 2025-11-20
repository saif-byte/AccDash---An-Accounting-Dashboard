/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  darkMode: 'class', // Enable dark mode manually
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#299D91', // Finebank Teal
          50: '#EAF8F7',
          100: '#D5F0EE',
          200: '#AEE1DD',
          300: '#86D1CC',
          400: '#5EC2BB',
          500: '#299D91',
          600: '#217D74',
          700: '#185E57',
          800: '#103F3A',
          900: '#081F1D',
        },
        secondary: {
          DEFAULT: '#525256', // Dark Gray Text
          light: '#A0A0A0',
        },
        dark: {
          bg: '#191919', // Sidebar Dark
          surface: '#2D2D2D',
          text: '#FFFFFF',
          muted: '#A0A0A0'
        },
        background: {
          light: '#F5F7FA', // Main BG
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
