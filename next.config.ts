import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "www.mmawards.com",
      },
      {
        protocol: "https",
        hostname: "bartowawards.com",
      },
    ],
  },
};

export default nextConfig;
