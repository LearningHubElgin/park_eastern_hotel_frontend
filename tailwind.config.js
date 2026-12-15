/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          950: '#0C0E12',
          900: '#14171E',
          800: '#1F242E',
          green: '#123326',
          greenLight: '#1C4A38',
          greenSoft: '#EBF4F0',
          ochre: '#C58F58',
          ochreLight: '#E8C5A0',
          sand: '#F5F2EB',
          stone: '#EAE6DF',
          cream: '#FAF8F5',
          dark: '#111317',
          muted: '#525B6C',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'island': '0 10px 30px -5px rgba(0, 0, 0, 0.08), 0 0 1px 1px rgba(0, 0, 0, 0.04)',
        'card': '0 4px 20px -2px rgba(17, 19, 23, 0.06)',
        'elevated': '0 20px 40px -15px rgba(18, 51, 38, 0.12)',
      }
    },
  },
  plugins: [],
}
