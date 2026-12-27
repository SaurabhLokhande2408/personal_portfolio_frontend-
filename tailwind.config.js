/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: 'rgb(var(--c-ivory) / <alpha-value>)',
        paper: 'rgb(var(--c-paper) / <alpha-value>)',
        linen: 'rgb(var(--c-linen) / <alpha-value>)',
        ink: 'rgb(var(--c-ink) / <alpha-value>)',
        charcoal: 'rgb(var(--c-charcoal) / <alpha-value>)',
        muted: 'rgb(var(--c-muted) / <alpha-value>)',
        terracotta: 'rgb(var(--c-terracotta) / <alpha-value>)',
        brown: 'rgb(var(--c-brown) / <alpha-value>)',
        sage: 'rgb(var(--c-sage) / <alpha-value>)',
        mustard: 'rgb(var(--c-mustard) / <alpha-value>)',
        slateInk: '#3D4852',
      },
      fontFamily: {
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        hand: ['"Caveat"', 'cursive'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        ink: '4px 4px 0px rgb(var(--c-shadow))',
        'ink-sm': '2.5px 2.5px 0px rgb(var(--c-shadow))',
        'ink-lg': '6px 6px 0px rgb(var(--c-shadow))',
        paper: '0 8px 28px -18px rgba(0, 0, 0, 0.35)',
      },
    },
  },
  plugins: [],
};
