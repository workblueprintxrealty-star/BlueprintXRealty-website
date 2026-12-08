import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  env: { BUILD_YEAR: String(new Date().getFullYear()) },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85, 100],
    remotePatterns: [
      // property photos uploaded from the admin panel
      { protocol: "https", hostname: "ik.imagekit.io", pathname: "/**" },
      // placeholder photography in the sample content
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
    ],
  },
};

export default nextConfig;
