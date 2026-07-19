/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Core Brand Identity & Swatches
        brand: {
          100: 'var(--colors-brand-100)',
          200: 'var(--colors-brand-200)',
          300: 'var(--colors-brand-300)',
          400: 'var(--colors-brand-400)',
          500: 'var(--colors-brand-500)',
          600: 'var(--colors-brand-600)',
          700: 'var(--colors-brand-700)',
          800: 'var(--colors-brand-800)',
          900: 'var(--colors-brand-900)',
          1000: 'var(--colors-brand-1000)',
        },
        // Brand Core Aliases
        ink: 'var(--colors-brand-1000)', // Navy 1000 / var(--colors-ink)
        slate: 'var(--colors-brand-700)', // Navy 700 / var(--colors-slate)
        misty: 'var(--colors-brand-200)', // Navy 200 / var(--colors-misty)
        linen: 'var(--colors-gold-secondary-200)', // Gold 200 / var(--colors-linen)
        sand: 'var(--colors-gold-secondary-300)', // Gold 300 / var(--colors-sand)
        brass: 'var(--colors-gold-secondary-600)', // Gold 600 / var(--colors-brass)
        lagoon: 'var(--colors-sky-400)', // Sky Blue 400 / var(--colors-lagoon)

        // Gold Secondary Colors & Swatches
        'gold-secondary': {
          100: 'var(--colors-gold-secondary-100)',
          200: 'var(--colors-gold-secondary-200)',
          300: 'var(--colors-gold-secondary-300)',
          400: 'var(--colors-gold-secondary-400)',
          500: 'var(--colors-gold-secondary-500)',
          600: 'var(--colors-gold-secondary-600)',
          700: 'var(--colors-gold-secondary-700)',
          800: 'var(--colors-gold-secondary-800)',
          900: 'var(--colors-gold-secondary-900)',
          1000: 'var(--colors-gold-secondary-1000)',
        },
        // Sky Blue Colors & Swatches
        sky: {
          100: 'var(--colors-sky-100)',
          200: 'var(--colors-sky-200)',
          300: 'var(--colors-sky-300)',
          400: 'var(--colors-sky-400)',
          500: 'var(--colors-sky-500)',
          600: 'var(--colors-sky-600)',
          700: 'var(--colors-sky-700)',
          800: 'var(--colors-sky-800)',
          900: 'var(--colors-sky-900)',
          1000: 'var(--colors-sky-1000)',
        },
        // Gray Neutral Colors
        'gray-neutral': {
          100: 'var(--colors-gray-neutral-100)',
          200: 'var(--colors-gray-neutral-200)',
          300: 'var(--colors-gray-neutral-300)',
          400: 'var(--colors-gray-neutral-400)',
          500: 'var(--colors-gray-neutral-500)',
          600: 'var(--colors-gray-neutral-600)',
          700: 'var(--colors-gray-neutral-700)',
          800: 'var(--colors-gray-neutral-800)',
          900: 'var(--colors-gray-neutral-900)',
          1000: 'var(--colors-gray-neutral-1000)',
        },
        // Functional / Alert Colors
        info: {
          100: 'var(--colors-blue-100)',
          500: 'var(--colors-blue-500)',
          1000: 'var(--colors-blue-1000)',
        },
        success: {
          100: 'var(--colors-success-100)',
          500: 'var(--colors-success-500)',
          1000: 'var(--colors-success-1000)',
        },
        warning: {
          100: 'var(--colors-yellow-100)',
          500: 'var(--colors-yellow-500)',
          1000: 'var(--colors-yellow-1000)',
        },
        error: {
          100: 'var(--colors-error-100)',
          500: 'var(--colors-error-500)',
          1000: 'var(--colors-error-1000)',
        },
      },
      spacing: {
        // Custom Spacing & Size Scale (from design-system.md / design-tokens.css)
        '0': 'var(--spacing-0)',
        '0.5': 'var(--spacing-0-5)',
        '1': 'var(--spacing-1)',
        '1.5': 'var(--spacing-1-5)',
        '2': 'var(--spacing-2)',
        '3': 'var(--spacing-3)',
        '4': 'var(--spacing-4)',
        '5': 'var(--spacing-5)',
        '6': 'var(--spacing-6)',
        '8': 'var(--spacing-8)',
        '10': 'var(--spacing-10)',
        '12': 'var(--spacing-12)',
        '16': 'var(--spacing-16)',
        '20': 'var(--spacing-20)',
        '24': 'var(--spacing-24)',
        '32': 'var(--spacing-32)',
        '40': 'var(--spacing-40)',
        '48': 'var(--spacing-48)',
        '56': 'var(--spacing-56)',
        '64': 'var(--spacing-64)',
        '80': 'var(--spacing-80)',
        '96': 'var(--spacing-96)',
        '120': 'var(--spacing-120)',
        '140': 'var(--spacing-140)',
        '160': 'var(--spacing-160)',
        '180': 'var(--spacing-180)',
        '192': 'var(--spacing-192)',
        '256': 'var(--spacing-256)',
        '320': 'var(--spacing-320)',
        '360': 'var(--spacing-360)',
        '400': 'var(--spacing-400)',
        '480': 'var(--spacing-480)',
      },
      fontFamily: {
        sans: 'var(--font-family-body)',
        body: 'var(--font-family-body)',
        display: 'var(--font-family-display)',
        secondary: 'var(--font-family-secondary)',
      },
    },
  },
  plugins: [],
}
