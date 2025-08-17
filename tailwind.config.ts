import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: ["class", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        border: 'rgb(var(--border-color) / <alpha-value>)',
        background: 'rgb(var(--bg-primary) / <alpha-value>)',
        foreground: 'rgb(var(--text-primary) / <alpha-value>)',
        primary: {
          DEFAULT: 'rgb(var(--accent-secondary) / <alpha-value>)',
          foreground: 'rgb(var(--primary-foreground) / <alpha-value>)',
        },
        secondary: {
          DEFAULT: 'rgb(var(--bg-secondary) / <alpha-value>)',
          foreground: 'rgb(var(--text-primary) / <alpha-value>)',
        },
        tertiary: 'rgb(var(--bg-tertiary) / <alpha-value>)',
      },
      backdropBlur: {
        DEFAULT: '10px',
      }
    },
  },
  plugins: [
    require('@tailwindcss/typography'), // <-- ADD THIS LINE
  ],
}
export default config