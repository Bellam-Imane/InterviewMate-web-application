/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2563EB',
          50: '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          500: '#3B82F6',
          600: '#2563EB',
          700: '#1D4ED8',
        },
        secondary: {
          DEFAULT: '#8B5CF6',
          50: '#F5F3FF',
          100: '#EDE9FE',
          200: '#DDD6FE',
          500: '#8B5CF6',
          600: '#7C3AED',
        },
        surface: '#F8FAFC',
        navy: '#172554',
      },
      fontFamily: {
        sans: ['Inter', 'Plus Jakarta Sans', 'system-ui', '-apple-system', 'sans-serif'],
        arabic: ['Cairo', 'Noto Sans Arabic', 'Tahoma', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 20px -2px rgba(23, 37, 84, 0.06), 0 2px 8px -2px rgba(23, 37, 84, 0.04)',
        card: '0 1px 3px rgba(23, 37, 84, 0.05), 0 10px 24px -6px rgba(37, 99, 235, 0.08)',
        tooltip: '0 12px 32px -4px rgba(23, 37, 84, 0.16), 0 4px 12px -2px rgba(37, 99, 235, 0.1)',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(6px) scale(0.97)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        pulseWave: {
          '0%, 100%': { transform: 'scaleY(0.45)' },
          '50%': { transform: 'scaleY(1)' },
        },
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.16s ease-out forwards',
        'pulse-wave': 'pulseWave 0.7s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
