/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Accent — "the cut": refined hi-vis safety amber (keeps PDC brand DNA)
        amber: {
          300: '#FFD23F',
          400: '#FCC419',
          DEFAULT: '#F5B301',
          500: '#F5B301',
          600: '#D49500',
          700: '#A86F00',
        },
        // Backwards-compatible brand alias used across older markup
        'pdc-yellow': '#F5B301',
        // Warm concrete neutrals (light base)
        concrete: {
          50: '#FAF9F7',
          100: '#F4F3F0',
          200: '#E9E7E1',
          300: '#D9D6CD',
          400: '#BEBAAF',
        },
        // Graphite / steel (dark anchor + text)
        graphite: {
          50: '#F5F6F7',
          100: '#E6E8EB',
          200: '#CFD3D8',
          300: '#AEB4BC',
          400: '#858C97',
          500: '#5E6671',
          600: '#434A54',
          700: '#2E333B',
          800: '#1E2127',
          900: '#141619',
          950: '#0C0D10',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
      maxWidth: {
        '8xl': '88rem',
      },
      boxShadow: {
        card: '0 1px 2px rgba(12,13,16,0.04), 0 8px 24px -12px rgba(12,13,16,0.12)',
        'card-hover': '0 2px 4px rgba(12,13,16,0.06), 0 20px 40px -16px rgba(12,13,16,0.22)',
        amber: '0 10px 30px -10px rgba(245,179,1,0.5)',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        kerf: {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
        blade: {
          '0%': { left: '0%' },
          '100%': { left: '100%' },
        },
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s cubic-bezier(0.16,1,0.3,1) forwards',
        kerf: 'kerf 0.9s cubic-bezier(0.16,1,0.3,1) forwards',
      },
    },
  },
  plugins: [],
};
