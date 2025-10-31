/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'Monaco', 'Consolas', 'monospace'],
      },
      colors: {
        log: {
          error: '#ef4444',
          warn: '#f59e0b',
          info: '#3b82f6',
          debug: '#6b7280',
          trace: '#9ca3af',
        }
      }
    },
  },
  plugins: [],
}