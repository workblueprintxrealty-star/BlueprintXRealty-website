import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  env: { BUILD_YEAR: String(new Date().getFullYear()) },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85, 100],
    // Placeholder photography. Replace with your own CDN / storage host later.
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com", pathname: "/**" }],
  },
};

export default nextConfig;
