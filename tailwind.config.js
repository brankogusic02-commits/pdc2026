/** @type {import('tailwindcss').Config} */
const v = (name) => `rgb(var(${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // The hall at night: blue-black steel tones sampled from the site photos
        hall: { DEFAULT: '#141D26', deep: '#0C141B', rise: '#1B2631', edge: '#2B3947', petrol: '#0F2429' },
        // Polished concrete: the one light surface
        slab: { DEFAULT: '#DDE2E3', 2: '#CCD3D6', light: '#F1F3F3' },
        // Tone-aware text and rules (set per section in index.css)
        fg: { DEFAULT: v('--fg'), 2: v('--fg2'), 3: v('--fg3') },
        rule: v('--rule'),
        mark: v('--mark'),
        // PDC yellow from the logo, plus the work-lamp glow
        signal: { DEFAULT: '#F6C11F', hover: '#FFD550', ink: '#6A5100' },
        lamp: '#FFE7B3',
        // Legacy names still used by the chat widget
        paper: { DEFAULT: '#E6EAEB', 2: '#DDE2E3', 3: '#C3CCD2', light: '#F5F6F6' },
        ink: { DEFAULT: '#141D26', 2: '#1B2631', 3: '#2B3947', mute: '#4A5763', soft: '#93A0AA' },
        line: { DEFAULT: '#A8B2B8', dark: '#2B3947' },
      },
      fontFamily: {
        sans: ['"Encode Sans"', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
      },
      maxWidth: { site: '82rem' },
    },
  },
  plugins: [],
};
