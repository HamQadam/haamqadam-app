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
        // حالا رنگ‌ها با فرمت مدرن rgb(var(...) / <alpha-value>) تعریف شده‌اند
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
        accent: {
          DEFAULT: 'rgb(var(--accent-primary) / <alpha-value>)',
          dark: 'rgb(var(--accent-primary-dark) / <alpha-value>)',
        },
        'text-secondary': 'rgb(var(--text-secondary) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['var(--font-inter)'],
        vazir: ['var(--font-vazirmatn)'],
      },
      borderRadius: {
        lg: `0.5rem`,
        md: `calc(0.5rem - 2px)`,
        sm: `calc(0.5rem - 4px)`,
      },
      backdropBlur: {
        sm: '4px',
      }
    },
  },
  plugins: [],
}
export default config