/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0D3B66',
          light: '#1B5B94',
          dark: '#07213B',
        },
        secondary: {
          DEFAULT: '#14213D',
          light: '#20335C',
          dark: '#0A1224',
        },
        accent: {
          DEFAULT: '#D4AF37',
          light: '#E5C158',
          dark: '#B39124',
        },
        surface: {
          light: '#F8FAFC',
          DEFAULT: '#FFFFFF',
          dark: '#0F172A',
        },
        darkText: '#111827',
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      letterSpacing: {
        luxury: '0.05em',
        luxuryWide: '0.1em',
        luxuryWidest: '0.15em',
      },
      boxShadow: {
        premium: '0 10px 30px -10px rgba(13, 59, 102, 0.08)',
        premiumHover: '0 20px 40px -15px rgba(212, 175, 55, 0.15)',
        glass: '0 8px 32px 0 rgba(13, 59, 102, 0.04)',
      },
      backdropBlur: {
        premium: '12px',
      },
    },
  },
  plugins: [],
}
