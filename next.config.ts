import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/sunscreen-site",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
