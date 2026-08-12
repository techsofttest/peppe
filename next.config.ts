import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  logging: {
    fetches: {
      fullUrl: true,
    },
  },

  async rewrites() {
    return [
      {
        source: "/api-proxy/:path*",
        destination:
          "https://www.techsoftwebsolutions.com/techsoft/demo/peppe_backend/public/api/:path*",
      },
    ];
  },

  images: {
    unoptimized: true, // Change to false if you want Next.js optimization
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "8000",
        pathname: "/uploads/**",
      },
      {
        protocol: "https",
        hostname: "www.techsoftwebsolutions.com",
        pathname: "/techsoft/demo/peppe_backend/public/uploads/**",
      },
    ],
  },
};

export default nextConfig;