/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Galvanised steel / sign-back greys
        paper: { DEFAULT: '#E7EAEB', 2: '#DADFE1', 3: '#C6CED2', light: '#FFFFFF' },
        ink: { DEFAULT: '#15191D', 2: '#1F252B', 3: '#333B43', mute: '#55606A', soft: '#8A949C' },
        line: { DEFAULT: '#B9C2C7', dark: '#2C4F86' },
        // Information / mandatory-sign blue: the main block colour
        plava: { DEFAULT: '#114B9B', hover: '#0D3E82', deep: '#0B2E61', pale: '#C9DAF2', wash: '#E3ECF8' },
        // Logo yellow: reserved for "call" actions
        signal: { DEFAULT: '#F6C11F', hover: '#FFD445', ink: '#6B5200' },
        // Barrier red: "before", required fields, errors, dead end
        crvena: { DEFAULT: '#C3161C' },
        // Safe-condition green: "after", confirmations
        zelena: { DEFAULT: '#1B7448' },
      },
      fontFamily: {
        sans: ['"Sofia Sans"', 'system-ui', 'sans-serif'],
        cond: ['"Sofia Sans Condensed"', '"Sofia Sans"', '"Arial Narrow"', 'sans-serif'],
        mono: ['"Sofia Sans Condensed"', '"Sofia Sans"', 'sans-serif'],
        display: ['"Sofia Sans Condensed"', '"Sofia Sans"', 'sans-serif'],
      },
      maxWidth: { site: '82rem' },
      borderRadius: { tag: '4px', btn: '7px', plate: '10px', board: '16px' },
    },
  },
  plugins: [],
};
