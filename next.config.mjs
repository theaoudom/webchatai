/** @type {import('next').NextConfig} */
const nextConfig = {
    // Keep APK-parsing packages (and their native deps like memcpy) server-side only.
    // This prevents webpack from trying to bundle bytebuffer/memcpy for the browser.
    serverExternalPackages: ['app-info-parser', 'bytebuffer', 'memcpy'],

    eslint: {
        // ESLint v9 + FlatCompat throws "Unknown options: useEslintrc, extensions"
        // during Vercel builds. Linting is still done locally via `yarn lint`.
        ignoreDuringBuilds: true,
    },

    // One canonical host: send www.dom-ai.xyz to dom-ai.xyz so Google doesn't see two copies.
    async redirects() {
        return [{
            source: '/:path*',
            has: [{ type: 'host', value: 'www.dom-ai.xyz' }],
            destination: 'https://dom-ai.xyz/:path*',
            permanent: true,
        }];
    },
};

export default nextConfig;
