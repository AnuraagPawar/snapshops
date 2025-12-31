/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                snapshop: {
                    default: '#084B83',
                    light_blue: '#E3E4DB',
                    background: '#E3E4DB',
                    yellow: '#32908F',
                    orange: '#267A79',
                    link: '#0D0000',
                    gray: '#CDCDCD',
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            }
        },
    },
    plugins: [
        require('tailwind-scrollbar-hide')
    ],
}
