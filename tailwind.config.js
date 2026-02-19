/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                border: "hsl(var(--border))",
                input: "hsl(var(--input))",
                ring: "hsl(var(--ring))",
                background: "hsl(var(--background))",
                foreground: "hsl(var(--foreground))",
                primary: {
                    DEFAULT: "hsl(158, 64%, 52%)", // Custom Wellness Green
                    foreground: "hsl(167, 40%, 5%)",
                    50: '#f2fcf9',
                    100: '#e1f5f0',
                    200: '#c4ebe2',
                    300: '#9addcf',
                    400: '#6ac7b6',
                    500: '#45ad9b', // Balanced Sage
                    600: '#328c7d',
                    700: '#2a7065',
                    800: '#255a52',
                    900: '#214b45',
                    950: '#0f2926', // Deep Moss
                },
                secondary: {
                    DEFAULT: "hsl(var(--secondary))",
                    foreground: "hsl(var(--secondary-foreground))",
                },
                destructive: {
                    DEFAULT: "hsl(var(--destructive))",
                    foreground: "hsl(var(--destructive-foreground))",
                },
                muted: {
                    DEFAULT: "hsl(var(--muted))",
                    foreground: "hsl(var(--muted-foreground))",
                },
                accent: {
                    DEFAULT: "hsl(var(--accent))",
                    foreground: "hsl(var(--accent-foreground))",
                },
                popover: {
                    DEFAULT: "hsl(var(--popover))",
                    foreground: "hsl(var(--popover-foreground))",
                },
                card: {
                    DEFAULT: "hsl(var(--card))",
                    foreground: "hsl(var(--card-foreground))",
                },
                // Custom Neutrals - "Organic Charcoal"
                neutral: {
                    50: '#f6f7f6', // Mist
                    100: '#ebeceb',
                    200: '#d7dad8',
                    300: '#b4b9b6',
                    400: '#8e9692',
                    500: '#6e7874', // Stone
                    600: '#565f5c',
                    700: '#454c4a',
                    800: '#3a3f3d',
                    900: '#313534',
                    950: '#08120f', // Deepest Green-Black (Base)
                    soft: '#f8fafc',
                    main: '#0f2926',
                    muted: '#6e7874',
                }
            },
            fontFamily: {
                sans: ['Manrope', 'sans-serif'],
                serif: ['"Cormorant Garamond"', 'serif'],
            },
            borderRadius: {
                '2xl': '1rem',
                '3xl': '1.5rem',
                '4xl': '2rem',
                'pill': '9999px',
            },
            animation: {
                'fade-up': 'fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
                'fade-in': 'fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
                'slide-in-left': 'slideInLeft 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
                'zoom-in': 'zoomIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
            },
            keyframes: {
                fadeUp: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideInLeft: {
                    '0%': { opacity: '0', transform: 'translateX(-2rem)' },
                    '100%': { opacity: '1', transform: 'translateX(0)' },
                },
                zoomIn: {
                    '0%': { opacity: '0', transform: 'scale(0.95)' },
                    '100%': { opacity: '1', transform: 'scale(1)' },
                }
            }
        },
    },
    plugins: [],
}
