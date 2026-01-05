/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,

    // Enable static exports if needed
    // output: 'export',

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

    // Image optimization
    images: {
        domains: [
            'gibs.earthdata.nasa.gov',
            'tiles.maps.eox.at',
        ],
        unoptimized: true,
    },

    // Headers for Cesium assets
    async headers() {
        return [
            {
                source: '/cesium/:path*',
                headers: [
                    {
                        key: 'Access-Control-Allow-Origin',
                        value: '*',
                    },
                ],
            },
        ];
    },
};

module.exports = nextConfig;
