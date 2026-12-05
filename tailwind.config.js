/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Raw concrete paper tones
        paper: { DEFAULT: '#EEECE6', 2: '#E4E1D9', 3: '#D8D4CA', light: '#F7F6F2' },
        // Ink / steel
        ink: { DEFAULT: '#121315', 2: '#1C1E21', 3: '#2A2C30', mute: '#62635F', soft: '#8C8B85' },
        line: { DEFAULT: '#C9C5BB', dark: '#34363A' },
        // Brand yellow from the PDC logo: the cut, the mark
        signal: { DEFAULT: '#F6C11F', hover: '#FFD24A', ink: '#7A5D00' },
      },
      fontFamily: {
        sans: ['Archivo', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      maxWidth: { site: '84rem' },
      letterSpacing: { tightest: '-0.035em' },
    },
  },
  plugins: [],
};
