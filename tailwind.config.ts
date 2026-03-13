import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#FAF8F5',
        'bg-secondary': '#F0EDEA',
        'text-primary': '#1A1A1A',
        'accent': '#2A7F7F',
        'accent-hover': '#1E5F5F',
        'accent-warm': '#C4917B',
        'border': '#E0DBD5',
        'text-muted': '#6B6560',
      },
      fontFamily: {
        display: ['var(--font-cabin)', 'sans-serif'],
        body: ['var(--font-cabin)', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'monospace'],
      },
      fontSize: {
        'hero': 'clamp(2.75rem, 5.5vw, 4.75rem)',
      },
      letterSpacing: {
        'display': '-0.03em',
      },
      lineHeight: {
        'body': '1.7',
        'relaxed': '1.8',
      },
      maxWidth: {
        'prose': '680px',
        'wide': '1200px',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', maxHeight: '0' },
          '100%': { opacity: '1', maxHeight: '600px' },
        },
        slideUp: {
          '0%': { opacity: '1', maxHeight: '600px' },
          '100%': { opacity: '0', maxHeight: '0' },
        },
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'slide-down': 'slideDown 0.3s ease-out forwards',
        'slide-up': 'slideUp 0.2s ease-in forwards',
      },
    },
  },
  plugins: [],
};
export default config;
