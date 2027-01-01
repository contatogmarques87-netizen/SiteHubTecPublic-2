/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#10283d",
          teal: "#24c7b5",
          amber: "#f4a623",
        },
      },
    },
  },
  plugins: [],
};
