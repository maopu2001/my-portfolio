import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    // Disable Next.js server-side image optimization proxy globally.
    // Images are served directly as-is from their original CDN / static source.
    unoptimized: true,
  },
  allowedDevOrigins: ["192.168.0.101"],
};

export default nextConfig;
