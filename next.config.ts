import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
  poweredByHeader: false,
  env: {
    // Web3Forms must be called from the browser (Cloudflare blocks server-side Node fetch with 403).
    // Bridge NEXT_WEB3FORMS_ACCESS_KEY so the existing .env.local works without renaming.
    NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY:
      process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ??
      process.env.NEXT_WEB3FORMS_ACCESS_KEY ??
      "",
  },
};

export default nextConfig;
