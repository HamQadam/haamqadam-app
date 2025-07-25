import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: ["class", '[data-theme="dark"]'], // هماهنگ‌سازی با سیستم تم شما
  theme: {
    extend: {
      colors: {
        border: 'var(--border-color)',
        background: 'var(--bg-primary)',
        foreground: 'var(--text-primary)',
        primary: {
          DEFAULT: 'var(--accent-secondary)',
          foreground: '#ffffff',
        },
        secondary: {
          DEFAULT: 'var(--bg-secondary)',
          foreground: 'var(--text-primary)',
        },
        tertiary: 'var(--bg-tertiary)',
        accent: {
          DEFAULT: 'var(--accent-primary)',
          dark: 'var(--accent-primary-dark)',
        },
        'text-secondary': 'var(--text-secondary',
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
    },
  },
  plugins: [],
}
export default config