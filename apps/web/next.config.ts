import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,

  // Enable strict mode in development
  reactStrictMode: true,

  // Optimize images
  images: {
    formats: ["image/avif", "image/webp"],
  },

  // Performance optimizations
  compress: true,

  // TypeScript configuration
  typescript: {
    // Fail build on type errors in production
    ignoreBuildErrors: false,
  },
};

export default nextConfig;
