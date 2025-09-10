import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ["places.googleapis.com"], // ✅ must be "images"
  },
};

export default nextConfig;
