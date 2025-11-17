/**
 * Tailwind configuration for the project.
 * This file defines the content paths so Tailwind purges unused styles.
 */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}