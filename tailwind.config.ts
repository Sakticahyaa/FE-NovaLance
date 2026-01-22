import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Sui-inspired color palette
        primary: {
          DEFAULT: '#298DFF',
          light: '#5BA8FF',
          dark: '#1870D9',
        },
        dark: {
          DEFAULT: '#011829',
          lighter: '#222529',
          light: '#343940',
        },
        gray: {
          text: '#89919F',
          border: '#4B515B',
        },
        success: '#10B981',
        warning: '#F59E0B',
        error: '#EF4444',
      },
      backdropBlur: {
        xs: '2.8px',
        custom: '7px',
      },
      borderRadius: {
        '2xl': '20px',
      },
      transitionTimingFunction: {
        'sui': 'cubic-bezier(0.51, 0, 0.08, 1)',
      },
      animation: {
        'slide-arrow': 'slideArrow 0.3s ease forwards',
        'fade-in': 'fadeIn 0.3s ease-in',
      },
      keyframes: {
        slideArrow: {
          '0%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(200%)' },
          '51%': { transform: 'translateX(-200%)' },
          '100%': { transform: 'translateX(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
