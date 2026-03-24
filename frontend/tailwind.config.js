/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{vue,js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#f0f7f4',
                    100: '#d9e9e4',
                    200: '#b8d5ce',
                    300: '#88c1b4',
                    400: '#5aad9a',
                    500: '#2EA677',
                    600: '#1B6B4A',
                    700: '#164d37',
                    800: '#0f3427',
                    900: '#081b1a',
                },
                success: '#00a651',
                warning: '#E89D3F',
                danger: '#E84545',
                background: '#EBF5F0',
            },
            backgroundColor: {
                light: '#EBF5F0',
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'Avenir', 'Helvetica', 'Arial', 'sans-serif'],
            },
            borderRadius: {
                lg: '0.5rem',
                md: '0.375rem',
            },
            spacing: {
                '128': '32rem',
                '144': '36rem',
            },
            transitionDuration: {
                '200': '200ms',
            },
        },
    },
    plugins: [],
}
