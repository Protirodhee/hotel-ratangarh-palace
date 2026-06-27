/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Deep Heritage Backgrounds
        heritage: {
          bg: '#0F1115',
          surface: '#171A1F',
          card: '#1E2228',
          elevated: '#252A31',
          border: 'rgba(176,141,87,0.18)',
        },
        // Antique Gold System
        gold: {
          50: '#FDF9F3',
          100: '#F5EBD8',
          200: '#E8D4B0',
          300: '#D4AF6A',
          400: '#C9A55A',
          500: '#B08D57',
          600: '#9A7A4C',
          700: '#7A613C',
          800: '#5A482D',
          900: '#3A2F1D',
        },
        // Ivory Text System
        ivory: {
          50: '#FDFBF8',
          100: '#F6F2EB',
          200: '#E8E4DB',
          300: '#D4CFC3',
          400: '#C8C2B7',
          500: '#A8A298',
          600: '#88837A',
          700: '#68645D',
          800: '#484540',
          900: '#282623',
        },
        // Stone Neutrals
        stone: {
          50: '#F7F6F4',
          100: '#ECE9E5',
          200: '#D9D4CD',
          300: '#BFB8AD',
          400: '#A39B8E',
          500: '#877E70',
          600: '#6B6357',
          700: '#4F4940',
          800: '#332F29',
          900: '#171513',
        },
      },
      backgroundImage: {
        'gradient-heritage': 'linear-gradient(180deg, #0F1115 0%, #171A1F 50%, #0F1115 100%)',
        'gradient-gold': 'linear-gradient(135deg, #B08D57 0%, #D4AF6A 50%, #9A7A4C 100%)',
        'gradient-card': 'linear-gradient(145deg, #1E2228 0%, #171A1F 100%)',
        'gradient-hero': 'linear-gradient(180deg, rgba(15,17,21,0.4) 0%, rgba(15,17,21,0.7) 50%, rgba(15,17,21,0.95) 100%)',
        'gradient-gold-soft': 'linear-gradient(180deg, rgba(176,141,87,0.08) 0%, transparent 100%)',
      },
      boxShadow: {
        'luxury': '0 8px 32px rgba(0, 0, 0, 0.4)',
        'card': '0 2px 12px rgba(0, 0, 0, 0.25)',
        'card-hover': '0 6px 24px rgba(0, 0, 0, 0.35)',
        'gold': '0 0 32px rgba(176, 141, 87, 0.15)',
        'gold-sm': '0 0 16px rgba(176, 141, 87, 0.1)',
        'inner-dark': 'inset 0 1px 2px rgba(0, 0, 0, 0.3)',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      letterSpacing: {
        'widest-2': '0.25em',
        'widest-3': '0.35em',
      },
      lineHeight: {
        'relaxed-2': '1.8',
      },
      transitionTimingFunction: {
        'luxury': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        'premium': 'cubic-bezier(0.23, 1, 0.32, 1)',
      },
      transitionDuration: {
        '400': '400ms',
        '600': '600ms',
        '800': '800ms',
      },
      animation: {
        'fade-in': 'fade-in 0.6s ease-out forwards',
        'slide-up': 'slide-up 0.7s cubic-bezier(0.23, 1, 0.32, 1) forwards',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};
