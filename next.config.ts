import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: false,
  },
  async redirects() {
    return [
      { source: "/cinedex", destination: "/#cinedex", permanent: false },
      { source: "/cinedex/:path*", destination: "/#cinedex", permanent: false },
      { source: "/events", destination: "/#events", permanent: false },
      { source: "/events/:path*", destination: "/#events", permanent: false },
      { source: "/competitions", destination: "/#competitions", permanent: false },
      { source: "/competitions/:path*", destination: "/#competitions", permanent: false },
      { source: "/members", destination: "/#members", permanent: false },
      { source: "/members/:path*", destination: "/#members", permanent: false },
      { source: "/join-us", destination: "/#join-us", permanent: false },
    ];
  },
};

export default nextConfig;
