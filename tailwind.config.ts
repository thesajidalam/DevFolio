import type { Config } from 'tailwindcss'

// --- DevFolio palette: violet-ink dark, cream text, lime accent, coral pop ---
const violet = {
  50: '#F1EDFF',
  100: '#E3DBFF',
  200: '#C9BBFF',
  300: '#AA95FF',
  400: '#9378FF',
  500: '#7B5CFF',
  600: '#6540F0',
  700: '#5230CC',
  800: '#3F269B',
  900: '#2E1C73',
  950: '#1D1248',
}

const lime = {
  50: '#F8FFE0',
  100: '#EEFFB3',
  200: '#E2FC80',
  300: '#D6F85A',
  400: '#C6F432',
  500: '#B0DC1E',
  600: '#8FB510',
  700: '#6E8A0C',
  800: '#526810',
  900: '#3C4C10',
}

const mint = {
  50: '#ECFDF5',
  100: '#D2FAE6',
  200: '#A8F3CF',
  300: '#7CEBB8',
  400: '#5EE6A8',
  500: '#3DDC97',
  600: '#22B878',
  700: '#178F5E',
  800: '#136F4A',
  900: '#0F5A3C',
}

const gold = {
  50: '#FFFBEB',
  100: '#FEF3C7',
  200: '#FDE68A',
  300: '#FCD34D',
  400: '#FFC53D',
  500: '#FFB224',
  600: '#D98E0B',
  700: '#B06E08',
  800: '#8A5409',
  900: '#6B410A',
}

const coral = {
  50: '#FFF3EF',
  100: '#FFE3DB',
  200: '#FFC7B8',
  300: '#FFA48D',
  400: '#FF8566',
  500: '#FF6B4A',
  600: '#EA4F2D',
  700: '#C23C1F',
  800: '#9A3220',
  900: '#7C2D1E',
}

const rose = {
  50: '#FFF1F3',
  100: '#FFE0E5',
  200: '#FFC2CC',
  300: '#FF9AAB',
  400: '#FF7389',
  500: '#F2556B',
  600: '#D93B54',
  700: '#B52A40',
  800: '#8F2335',
  900: '#741F2F',
}

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // --- Neutrals: violet-tinted ink (replaces cool slate) ---------------
        slate: {
          50: '#F7F4FB',
          100: '#EEE9F6',
          200: '#DCD5EA',
          300: '#BDB5D4',
          400: '#A59DBF',
          500: '#8179A0',
          600: '#5F5883',
          700: '#433D66',
          800: '#2A2550',
          900: '#1B1738',
          950: '#0F0D22',
        },
        // --- Brand primary: signature violet ---------------------------------
        brand: violet,
        indigo: violet,
        // --- Info signals reuse the violet family -----------------------------
        blue: violet,
        cyan: violet,
        // --- Signature accent: lime -------------------------------------------
        accent: lime,
        // --- Success / healthy (mint) -----------------------------------------
        teal: mint,
        success: mint,
        emerald: mint,
        green: mint,
        // --- Warning (gold) ----------------------------------------------------
        warning: gold,
        amber: gold,
        yellow: gold,
        // --- Warm tier: brand coral --------------------------------------------
        orange: coral,
        // --- Danger / destructive ----------------------------------------------
        error: rose,
        red: rose,
        rose: rose,
        // --- App surface tokens (violet ink) -----------------------------------
        surface: {
          base: '#0F0D22',
          deep: '#0A0918',
          raised: '#15122B',
          card: '#1B1738',
          elevated: '#221D45',
          floating: '#2A2454',
        },
        ink: {
          DEFAULT: '#FFF3E0',
          muted: '#A59DBF',
        },
        // --- Border line tones --------------------------------------------------
        line: {
          soft: '#2D2856',
          mid: '#3C3570',
        },
      },
      fontFamily: {
        sans: [
          'var(--font-inter)',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica',
          'Arial',
          'sans-serif',
        ],
        display: [
          'var(--font-sora)',
          'var(--font-inter)',
          'ui-sans-serif',
          'system-ui',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
        mono: [
          'var(--font-jetbrains)',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Consolas',
          'monospace',
        ],
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out both',
        'pop-up': 'popUp 0.35s ease-out both',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        popUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
