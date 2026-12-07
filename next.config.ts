import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export so the entire site deploys directly to Cloudflare Pages or Netlify
  // with zero external database or server runtime required.
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
