import type { NextConfig } from "next";

const oneYear = "public, max-age=31536000, immutable";
const oneWeek = "public, max-age=604800, stale-while-revalidate=86400";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [390, 430, 640, 750, 828, 1080, 1200, 1536, 1920],
    imageSizes: [96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days for optimized images
    qualities: [70, 72, 75, 78, 80, 82, 85, 90],
  },
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: oneWeek }],
      },
      {
        source: "/brand/:path*",
        headers: [{ key: "Cache-Control", value: oneYear }],
      },
    ];
  },
};

export default nextConfig;
