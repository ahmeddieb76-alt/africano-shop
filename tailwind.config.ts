import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#0B6E4F', dark: '#084F39', deep: '#053B2B', light: '#E7F2ED' },
        gold: { DEFAULT: '#F4B942', light: '#FDF3DC', dark: '#C9942B' },
        ink: '#0F1A16',
        muted: '#5B6B65',
        canvas: '#F6F8F6',
        line: '#E3E9E5',
      },
      fontFamily: {
        cairo: ['var(--font-cairo)', 'Segoe UI', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(15,26,22,.05), 0 12px 28px -18px rgba(15,26,22,.35)',
        lift: '0 2px 4px rgba(15,26,22,.06), 0 18px 40px -20px rgba(11,110,79,.45)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
    },
  },
  plugins: [],
};

export default config;
