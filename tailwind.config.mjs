/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        canvas: '#f8f7f4',
        surface: '#ffffff',
        muted: '#efede8',
        line: '#dcd9d1',
        ink: '#111315',
        'ink-soft': '#444b54',
        'ink-muted': '#67707a',
        hdpe: '#14171c',
        'hdpe-deep': '#0c0e12',
        copper: {
          DEFAULT: '#c2410c',
          hover: '#9a3412',
          soft: '#fff7ed',
          border: '#fed7aa',
        },
      },
    },
  },
  plugins: [],
};
