/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // pulled these from the design plan, not tailwind defaults
        cream: "#FBF3E6",
        creamDeep: "#F3E6D2",
        card: "#FFFCF6",
        ink: "#3A2A1D",
        inkSoft: "#6B5843",
        line: "#E7D8C1",
        coral: "#D9622B",
        coralInk: "#B23C13",
        gold: "#8F6A16",
        green: "#3F6B2A",
      },
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        body: ["Work Sans", "sans-serif"],
      },
      borderRadius: {
        xl2: "22px",
      },
    },
  },
  plugins: [],
};
