import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';
import flowbite from "flowbite-react/tailwind";

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.jsx',
        flowbite.content(),
    ],

    theme: {
        extend: {
            colors: {
                myDark: "#131E35",
                myBlue: "#3D5A98",
                myRed: "#BF0202",
            },
            screens: {
                lmd: { min: "1024px", max: "1250px" },
            },
            boxShadow: {
                btnShadow: "4px 4px 0 #BF0202",
            },
            fontFamily: {
                custom: ['Exo 2', ...defaultTheme.fontFamily.sans],
            },
        },
    },

    plugins: [forms, flowbite.plugin(),],
};
