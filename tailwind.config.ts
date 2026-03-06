import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#111F25',
        secondary: '#22232F',
        accent: '#006FFF',
        gradient: {
          purple: '#8000FF',
          blue: '#0372FF',
          cyan: '#70F3E4',
        }
      },
    },
  },
  plugins: [],
} satisfies Config;
