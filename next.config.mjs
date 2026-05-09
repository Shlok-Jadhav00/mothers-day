/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allow images from any domain (for placeholder images)
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
    // Also allow unoptimized images for local files
    unoptimized: false,
  },
};

export default nextConfig;
