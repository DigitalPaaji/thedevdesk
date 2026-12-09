
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Static HTML export
  output: "export",

  // Generate trailing slashes for static hosting
  trailingSlash: true,

  // Disable Next.js image optimization for static export
  images: {
    unoptimized: true,
  },

  // Production build optimizations
  poweredByHeader: false,
};

export default nextConfig;
