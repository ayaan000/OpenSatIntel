/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './src/**/*.{js,ts,jsx,tsx,mdx}',
        './app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                // Primary brand colors
                primary: {
                    50: '#eef2ff',
                    100: '#e0e7ff',
                    200: '#c7d2fe',
                    300: '#a5b4fc',
                    400: '#818cf8',
                    500: '#6366f1',
                    600: '#4f46e5',
                    700: '#4338ca',
                    800: '#3730a3',
                    900: '#312e81',
                    950: '#1e1b4b',
                },
                // Accent colors for data visualization
                accent: {
                    blue: '#3b82f6',
                    green: '#10b981',
                    yellow: '#f59e0b',
                    red: '#ef4444',
                    purple: '#8b5cf6',
                    cyan: '#06b6d4',
                    orange: '#f97316',
                },
                // Infrastructure colors
                infra: {
                    oil: '#854d0e',
                    refinery: '#dc2626',
                    pipeline: '#ca8a04',
                    port: '#0284c7',
                    power: '#7c3aed',
                    mining: '#d97706',
                },
                // Tracking colors
                tracking: {
                    ship: '#06b6d4',
                    aircraft: '#22c55e',
                    satellite: '#a855f7',
                },
                // Dark theme foundation
                dark: {
                    bg: '#0a0a0f',
                    surface: '#111118',
                    border: '#1e1e2e',
                    text: '#e2e8f0',
                    muted: '#64748b',
                },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
            animation: {
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'spin-slow': 'spin 8s linear infinite',
                'fade-in': 'fadeIn 0.5s ease-out',
                'slide-up': 'slideUp 0.3s ease-out',
                'glow': 'glow 2s ease-in-out infinite alternate',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(10px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                glow: {
                    '0%': { boxShadow: '0 0 5px rgba(99, 102, 241, 0.5)' },
                    '100%': { boxShadow: '0 0 20px rgba(99, 102, 241, 0.8)' },
                },
            },
            backdropBlur: {
                xs: '2px',
            },
        },
    },
    plugins: [],
};
