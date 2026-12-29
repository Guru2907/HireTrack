/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // "Night ledger": charcoal page, cream ink, hairline rules, one gold accent.
      // Contrast is noted against paper.raised (cards) where it decided the shade.
      colors: {
        paper: { DEFAULT: '#18171B', raised: '#212026', sunk: '#2E2C34' },
        ink: { DEFAULT: '#F4EFE4', soft: '#D2CCBF', muted: '#A9A49A', faint: '#9C978D' },
        // `line` is for decorative rules; `line.control` (3.2:1) is for anything you can type in or press.
        line: { DEFAULT: '#34323B', control: '#706C78' },
        accent: { DEFAULT: '#E8B64A', hover: '#F2C769', soft: '#4A3B1C' },
        danger: { DEFAULT: '#F0857A', hover: '#F5A198', soft: '#3A2226' },
        success: { DEFAULT: '#4DBB95', soft: '#1C312B' },
        // Dark text for solid accent and danger fills.
        'on-fill': '#18171B',
        scrim: '#000000',
        // Application statuses: small dots and bars, always next to a text label, never colour alone.
        // Interview is a deeper amber than the accent so a status never reads as a button.
        status: { applied: '#6FA0DA', interview: '#B57A0A', offer: '#4DBB95', rejected: '#B0619B' },
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      keyframes: {
        'fade-in': { from: { opacity: '0' }, to: { opacity: '1' } },
        'sheet-in': { from: { transform: 'translateX(24px)', opacity: '0' }, to: { transform: 'translateX(0)', opacity: '1' } },
        'drawer-in': { from: { transform: 'translateX(-24px)', opacity: '0' }, to: { transform: 'translateX(0)', opacity: '1' } },
        'pop-in': { from: { transform: 'translateY(8px)', opacity: '0' }, to: { transform: 'translateY(0)', opacity: '1' } },
      },
      animation: {
        'fade-in': 'fade-in 150ms ease-out',
        'sheet-in': 'sheet-in 180ms ease-out',
        'drawer-in': 'drawer-in 180ms ease-out',
        'pop-in': 'pop-in 160ms ease-out',
      },
    },
  },
  plugins: [],
};
