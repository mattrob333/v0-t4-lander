/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
    './hooks/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['var(--font-cormorant)', 'Georgia', 'serif'],
        body: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-dm-mono)', 'Menlo', 'monospace'],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        navy: {
          50: '#e8ecf2',
          100: '#c5cfe0',
          200: '#9eafca',
          300: '#778fb5',
          400: '#5a77a5',
          500: '#3d5f96',
          600: '#2d4a78',
          700: '#1e355a',
          800: '#0f213c',
          900: '#0a1628',
          950: '#050b14',
        },
        cream: {
          50: '#fdfcfa',
          100: '#faf8f3',
          200: '#f5f0e8',
          300: '#ede5d5',
          400: '#e2d6be',
          500: '#d4c4a5',
          600: '#bfa88a',
          700: '#a58c6f',
          800: '#8a7258',
          900: '#6e5b47',
        },
        teal: {
          50: '#e6f5f4',
          100: '#b3e2de',
          200: '#80cfca',
          300: '#4dbcb5',
          400: '#26aea5',
          500: '#0d9488',
          600: '#0b7f75',
          700: '#096962',
          800: '#07534e',
          900: '#053d3a',
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
