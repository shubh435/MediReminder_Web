import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primaryStart: '#4FACFE',
        primaryEnd: '#00F2FE',
        secondary: '#1E1E2F',
        success: '#4CAF50',
        textDark: '#0F172A',
        textLight: '#F8FAFC',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        content: '1100px',
      },
    },
  },
  plugins: [],
};

export default config;
