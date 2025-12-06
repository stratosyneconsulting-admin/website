/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#0F172A", // Midnight Navy
                background: "#F8FAFC", // Ghost White
                accent: "#0EA5E9", // Stratosyne Cyan
                secondary: "#64748B", // Slate Grey
            },
            fontFamily: {
                sans: ["Inter", "sans-serif"],
                body: ["Roboto", "sans-serif"],
            },
            container: {
                center: true,
                padding: "2rem",
                screens: {
                    "2xl": "1280px",
                },
            },
        },
    },
    plugins: [],
}
