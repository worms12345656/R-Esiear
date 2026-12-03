/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    colors: {
      "primary-color": "#0D6EFD",
      "text-gray": "#889898",
      "text-white": "#ffffff",
      "bg-home": "#ffffff",
      "bg-form": "#fafafa",
      "bg-form-1": "#ffffff",
      "btn-login": "#000000",
      "border-gray": "#dddddd",
      gold: "#FFD966",
      silver: "#DDE6ED",
      bronze: "#CD7F32",
      black: "#000000",
      white: " #FFFFFF",
      gold: "#FFD966",
      silver: "#DDE6ED",
      bronze: "#CD7F32",
      black: "#000000",
      white: " #FFFFFF",
      green: "#74E291",
      "border-light-gray": "#F2F2F2",
      "blue-white": " #39A7FF",
      red: "#EF4040",
    },
    extend: {
      height: {
        sideMenu: "817px",
      },
      backgroundImage: {
        trophy: "url(./assets/trophy.png)",
        number2: "url(./assets/number2.png)",
        number3: "url(./assets/number3.png)",
        award: "url(./assets/award.png)",
      },
      rotate: {
        20: "20deg",
        backgroundImage: {
          trophy: "url(./assets/trophy.png)",
          number2: "url(./assets/number2.png)",
          number3: "url(./assets/number3.png)",
          award: "url(./assets/award.png)",
        },
        rotate: {
          20: "20deg",
        },
        fontFamily: {
          rufinaBold: ['"rufina bold"'],
        },
      },
    },
    plugins: [],
  },
};
