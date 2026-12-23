/** @type {import('next').NextConfig} */
const nextConfig = {
    // The blog and About page are switched off. Temporary redirects keep old links
    // working; remove an entry if its page returns.
    async redirects() {
        return [
            { source: '/blogs/:path*', destination: '/', permanent: false },
            { source: '/about', destination: '/', permanent: false },
        ];
    },
    images: {
        remotePatterns: [
            { protocol: 'https', hostname: 'images.unsplash.com' },
        ],
    },
};

export default nextConfig;
