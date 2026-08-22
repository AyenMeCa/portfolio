import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        bg: '#141210',
        text: '#F5F1EA',
        'text-secondary': '#B4ACA0',
        'text-tertiary': '#766F63',
        accent: {
          DEFAULT: '#E4712E',
          hover: '#F0895A',
          light: 'rgba(228,113,46,0.16)',
          lighter: 'rgba(228,113,46,0.55)',
        },
        border: {
          light: 'rgba(255,255,255,0.08)',
          lighter: 'rgba(255,255,255,0.12)',
          medium: 'rgba(255,255,255,0.14)',
          hover: 'rgba(255,255,255,0.18)',
        },
        grid: 'rgba(255,255,255,0.09)',
      },
      fontFamily: {
        grotesk: ['Space Grotesk', 'sans-serif'],
        manrope: ['Manrope', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
      fontSize: {
        xs: '11px',
        sm: '12px',
        base: '15px',
        lg: '16px',
        xl: '17px',
        '2xl': '20px',
        '3xl': 'clamp(22px, 2.4vw, 28px)',
        '4xl': 'clamp(24px, 2.6vw, 32px)',
        '5xl': 'clamp(32px, 4.5vw, 52px)',
        '6xl': 'clamp(38px, 6.5vw, 76px)',
        '7xl': 'clamp(44px, 8vw, 104px)',
        '8xl': 'clamp(52px, 9.5vw, 124px)',
      },
      spacing: {
        gutter: 'clamp(24px, 6vw, 80px)',
        'gutter-lg': 'clamp(24px, 8vw, 120px)',
      },
      letterSpacing: {
        heading: '-0.02em',
        subheading: '-0.01em',
        label: '0.16em',
        mono: '0.08em',
      },
      lineHeight: {
        tight: '0.94',
        snug: '1.02',
        normal: '1.6',
        relaxed: '1.65',
        loose: '1.7',
      },
      borderRadius: {
        minimal: '3px',
        pill: '999px',
      },
    },
  },
} satisfies Config;
