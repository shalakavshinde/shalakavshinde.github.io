/** @type {import('tailwindcss').Config} */

// The site's fixed 11-token palette. Values live in src/styles/tokens.css;
// Tailwind only references the CSS variables so there is one source of truth.
// theme.colors is REPLACED (not extended): Tailwind's default palette is unavailable.
const token = (name) => `var(--color-${name})`;

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      ink: token('ink'),
      body: token('body'),
      muted: token('muted'),
      border: token('border'),
      background: token('background'),
      surface: token('surface'),
      navy: token('navy'),
      'navy-tint': token('navy-tint'),
      gold: token('gold'),
      'gold-text': token('gold-text'),
      'on-dark': token('on-dark'),
    },
    extend: {
      // Defaults Tailwind would otherwise derive from its (now removed) default palette
      borderColor: { DEFAULT: token('border') },
      ringColor: { DEFAULT: token('navy') },
      ringOffsetColor: { DEFAULT: token('surface') },
    },
  },
  plugins: [],
}
