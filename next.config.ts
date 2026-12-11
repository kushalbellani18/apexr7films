import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the project root (there is an unrelated package-lock.json in the home folder)
  turbopack: { root: __dirname },
  images: {
    // YouTube thumbnails for projects that don't have their own image yet
    remotePatterns: [{ protocol: "https", hostname: "img.youtube.com", pathname: "/vi/**" }],
  },
};

export default nextConfig;
