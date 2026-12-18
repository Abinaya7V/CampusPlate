import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'brand-orange': '#FF5200',
        'brand-orange-d': '#C2410C',
        'brand-tint': '#FFF1E8',
        ink: '#1B1E2B',
        slate: '#595C6B',
        canvas: '#FFF8F3',
        surface: '#FFFFFF',
        border: '#F0E4DA',
        success: '#1B8A4B',
        warning: '#B45309',
        danger: '#C62828',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      fontSize: {
        xs: ['12px', { lineHeight: '16px' }],
        sm: ['14px', { lineHeight: '20px' }],
        base: ['16px', { lineHeight: '24px' }],
        lg: ['20px', { lineHeight: '28px' }],
        xl: ['28px', { lineHeight: '36px' }],
        '2xl': ['40px', { lineHeight: '48px' }],
      },
      borderRadius: {
        card: '16px',
        control: '12px',
        pill: '9999px',
      },
      boxShadow: {
        card: '0 4px 20px rgba(27,30,43,0.06)',
      },
    },
  },
  plugins: [],
};

export default config;
