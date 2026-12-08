import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export served by a Cloudflare Worker with static assets (see wrangler.jsonc).
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // @ts-ignore - allowedDevOrigins is required for cross-origin dev access but might not be in the type definition yet
  allowedDevOrigins: ["100.83.102.24"]
};

export default nextConfig;
