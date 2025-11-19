import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "3210",
        pathname: "/api/storage/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "3210",
        pathname: "/api/storage/**",
      },
      {
        protocol: "https",
        hostname: "**.convex.cloud",
        pathname: "/api/storage/**",
      },
    ],
    // Disable optimization for localhost during development
    unoptimized: process.env.NODE_ENV === "development",
  },
}

export default nextConfig
