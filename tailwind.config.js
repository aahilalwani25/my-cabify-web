import { heroui } from "@heroui/theme"

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    './src/layouts/**/*.{js,ts,jsx,tsx,mdx}',
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
    screens: {
      // 📱 Mobile breakpoints
      'mobile-sm': '320px',  // Small phones (e.g., Galaxy A01)
      'mobile-md': '375px',  // Standard iPhones (e.g., iPhone X/13)
      'mobile-lg': '420px',  // Larger phones (e.g., Pixel 7, Galaxy S23)

      // 💻 Default responsive breakpoints
      'md': '768px',   // Tablets
      'lg': '1024px',  // Laptops
      'xl': '1280px',  // Desktops
      '2xl': '1536px', // Large screens
    },
  },
  darkMode: "class",
  plugins: [heroui()],
}
