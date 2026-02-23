import type { Config } from 'tailwindcss';

const config: Config = {
    content: [
        './pages/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
        './app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                coffee: {
                    bg: {
                        primary: '#1A0F0A',
                        secondary: '#2D1810',
                        tertiary: '#3D2820',
                    },
                    border: '#5A4034',
                    text: {
                        primary: '#F5E6D3',
                        secondary: '#C9B8A0',
                    },
                    accent: '#4F9C8F',
                    gold: '#FFD700',
                }
            },
            backgroundImage: {
                'coffee-gradient': 'linear-gradient(135deg, #2D1810 0%, #1A0F0A 100%)',
            }
        },
    },
    plugins: [],
};

export default config;
