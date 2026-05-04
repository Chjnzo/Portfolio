/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Tech palette
        tech: {
          bg: '#0a0a0a',
          surface: '#111111',
          border: '#222222',
          muted: '#888888',
          accent: '#3b82f6',
          'accent-hover': '#60a5fa',
          text: '#f5f5f5',
          'text-muted': '#a3a3a3',
        },
        // Creative palette
        creative: {
          bg: '#0d0108',
          surface: '#1a0212',
          red: '#ef233c',
          yellow: '#ffd60a',
          blue: '#4361ee',
          green: '#06d6a0',
          orange: '#fb5607',
          pink: '#ff006e',
          text: '#ffffff',
          'text-muted': '#e0c6e0',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Helvetica Neue', 'Arial', 'sans-serif'],
        display: ['Inter', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-in-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      transitionDuration: {
        800: '800ms',
      },
    },
  },
  plugins: [],
}
