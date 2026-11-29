import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: "standalone",
  // Astro-style URLs из источника: /skachat/ вместо /skachat (без редиректов)
  trailingSlash: true,
};

export default nextConfig;
