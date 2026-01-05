/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,

    // Enable static exports for GitHub Pages
    output: 'export',

    // Base path for GitHub Pages (repository name)
    basePath: '/OpenSatIntel',
    assetPrefix: '/OpenSatIntel/',

    // Cesium configuration
    webpack: (config, { isServer }) => {
        // Handle Cesium workers
        config.resolve.fallback = {
            ...config.resolve.fallback,
            fs: false,
            path: false,
        };

        return config;
    },

    // Environment variables
    env: {
        NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000',
        NEXT_PUBLIC_GEOPROCESSING_URL: process.env.NEXT_PUBLIC_GEOPROCESSING_URL || 'http://localhost:8000',
    },

    // Image optimization - must be unoptimized for static export
    images: {
        domains: [
            'gibs.earthdata.nasa.gov',
            'tiles.maps.eox.at',
        ],
        unoptimized: true,
    },

    // Trailing slash for GitHub Pages compatibility
    trailingSlash: true,
};

module.exports = nextConfig;
