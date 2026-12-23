import type { NextConfig } from "next";

const basePath =
  process.env.VERCEL || process.env.NODE_ENV !== "production"
    ? ""
    : "/portfolio-by-kani";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath,
  devIndicators: false,
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
