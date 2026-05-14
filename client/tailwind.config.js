/** @type {import('tailwindcss').config}*/
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                logo: ["playwrite-cc-hr", "sans-serif"],
                sans: ["Inter", "system-ui"],
            },
        },


    },
    plugins: [],
    extend: {
        keyframes: {
            verticalScroll: {
                "0%": { transform: "translateY(0%)" },
                "100%": { transform: "translateY(-50%)" },
            },
        },
        animation: {
            "vertical-scroll": "verticalScroll 22s linear infinite",
        },
    },
    extend: {
        keyframes: {
            expand: {
                '0%': { opacity: '0', transform: 'translateY(-8px)' },
                '100%': { opacity: '1', transform: 'translateY(0)' },
            },
        },
        animation: {
            expand: 'expand 0.3s ease-out',
        },
    },
extend: {
  keyframes: {
    fadeIn: {
      '0%': { opacity: '0', transform: 'scale(0.95)' },
      '100%': { opacity: '1', transform: 'scale(1)' },
    },
  },
  animation: {
    fadeIn: 'fadeIn 0.25s ease-out',
  },
},


};

