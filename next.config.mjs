/** @type {import('next').NextConfig} */
const nextConfig = {
    // The blog is switched off for now. Temporary redirects keep old links working;
    // remove this block when the blog returns.
    async redirects() {
        return [{ source: '/blogs/:path*', destination: '/', permanent: false }];
    },
    images: {
        remotePatterns: [
            { protocol: 'https', hostname: 'images.unsplash.com' },
        ],
    },
};

export default nextConfig;
