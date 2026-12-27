import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    emerald: "#14612B",
                    dark: "#0B120D",
                    gold: "#249A42",
                    cream: "#FFFFFF",
                },
            },
            fontFamily: {
                sans: ['var(--plex)', 'monospace'],
            },
        },
    },
    plugins: [],
};
export default config;