/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        // We ensure purple/indigo is used carefully via utilities
        premium: {
          border: 'rgba(226, 232, 240, 0.6)',
          bg: '#FAFBFC',
        }
      },
      boxShadow: {
        'premium-sm': '0 2px 10px -4px rgba(0,0,0,0.05)',
        'premium-md': '0 4px 20px -8px rgba(0,0,0,0.08)',
        'premium-lg': '0 8px 30px -12px rgba(0,0,0,0.12)',
        'premium-inner': 'inset 0 2px 4px 0 rgba(0,0,0,0.02)',
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '20px',
      }
    },
  },
  plugins: [],
}
