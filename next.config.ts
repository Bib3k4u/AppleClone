import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.apple.com',
        pathname: '/v/airpods-pro/**',
      },
      {
        protocol: 'https',
        hostname: 'www.apple.com',
        pathname: '/v/apple-watch-series-11/**',
      },
      {
        protocol: 'https',
        hostname: 'www.apple.com',
        pathname: '/in/apple-watch-series-11/**',
      },
    ],
  },
};

export default nextConfig;
