/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Next's image optimizer doesn't run on Cloudflare Workers (OpenNext without an IMAGES
    // binding): /_next/image returned the untouched 3.9 MB original. Images are pre-sized
    // in /public instead (e.g. logo-128.webp, logo-320.webp), so serve them as-is.
    unoptimized: true,
  },
  experimental: {
    // Ships the stylesheet inside the HTML instead of a render-blocking <link>, removing a
    // round trip before first paint. Worth it here: one landing page, mostly first-time visitors.
    inlineCss: true,
  },
};

export default nextConfig;
