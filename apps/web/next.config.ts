import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  reactStrictMode: true,
  images: {
    unoptimized: true, // Required for static export
    formats: ["image/avif", "image/webp"],
  },
  trailingSlash: true,
  reactCompiler: true,

  // Performance optimizations
  compress: true,

  // TypeScript configuration
  typescript: {
    // Fail build on type errors in production
    ignoreBuildErrors: false,
  },
};

export default nextConfig;
