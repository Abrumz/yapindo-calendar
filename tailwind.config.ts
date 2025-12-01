import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
        "./component/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "var(--color-primary)",
                accent: "var(--color-accent)",
                neutral: "var(--color-neutral)",
                "soft-gray": "var(--color-soft-gray)",
                base: "var(--color-base)",
            },
            fontFamily: {
                sans: ["var(--font-sans)"],
                calendar: ["var(--font-poppins)"],
            },
        },
    },
    plugins: [],
};
export default config;
