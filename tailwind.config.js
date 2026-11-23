/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // ── Dynamic Surfaces (Bold Glass & Tonal Canvas) ───
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        'surface-raised': 'var(--surface-raised)',
        'surface-overlay': 'var(--surface-overlay)',
        'glass-bg': 'var(--glass-bg)',
        'glass-elevated': 'var(--glass-bg-elevated)',
        // ── Dynamic Borders ──────────────────────────
        border: 'var(--border)',
        'border-active': 'var(--border-active)',
        'glass-border': 'var(--glass-border)',
        // ── Dynamic Typography ───────────────────────
        'text-primary': 'var(--text-primary)',
        'text-secondary': 'var(--text-secondary)',
        'text-muted': 'var(--text-muted)',
        'text-code': 'var(--text-code)',
        text: {
          primary: 'var(--text-primary)',
          secondary: 'var(--text-secondary)',
          muted: 'var(--text-muted)',
          code: 'var(--text-code)',
        },
        // ── Dynamic Primary Accents ──────────────────
        accent: {
          DEFAULT: 'var(--accent)',
          ai: 'var(--accent-ai)',
          bg: 'var(--accent-bg)',
          border: 'var(--accent-border)',
        },
        'accent-ai': 'var(--accent-ai)',
        'accent-bg': 'var(--accent-bg)',
        'accent-border': 'var(--accent-border)',
        'accent-ai-bg': 'var(--accent-ai-bg)',
        'accent-ai-border': 'var(--accent-ai-border)',
        // ── Expanded Warm Earth & Spice Palette ──────
        cognac: 'var(--color-cognac)',
        terracotta: 'var(--color-terracotta)',
        honey: 'var(--color-honey)',
        plum: 'var(--color-plum)',
        sage: 'var(--color-sage)',
        walnut: 'var(--color-walnut)',
        // ── Semantic ─────────────────────────────────
        'status-green': 'var(--semantic-success)',
        'metric-amber': 'var(--semantic-metric)',
        'semantic-success': 'var(--semantic-success)',
        'semantic-metric': 'var(--semantic-metric)',
      },
      fontFamily: {
        display: ['Newsreader', 'Georgia', 'serif'],
        heading: ['Newsreader', 'Georgia', 'serif'],
        body: ['Plus Jakarta Sans', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        sans: ['Plus Jakarta Sans', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      boxShadow: {
        glass: 'var(--glass-shadow)',
      },
      animation: {
        'shimmer-once': 'shimmer-once 0.8s ease-out 0.5s both',
        'pulse-dot': 'pulse-dot 2s ease-in-out infinite',
      },
      keyframes: {
        'shimmer-once': {
          '0%': { backgroundPosition: '-100% center' },
          '100%': { backgroundPosition: '300% center' },
        },
        'pulse-dot': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.5', transform: 'scale(0.85)' },
        },
      },
      transitionTimingFunction: {
        enter: 'cubic-bezier(0.22, 1, 0.36, 1)',
        spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        exit: 'cubic-bezier(0.4, 0, 1, 1)',
      },
    },
  },
  plugins: [],
};
