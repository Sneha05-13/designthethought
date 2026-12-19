import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn-images-1.medium.com",
      },
      {
        protocol: "https",
        hostname: "cdn-images-2.medium.com",
      },
      {
        protocol: "https",
        hostname: "miro.medium.com",
      },
      {
        protocol: "https",
        hostname: "*.medium.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.designthethought.com" }],
        destination: "https://designthethought.com/:path*",
        permanent: true,
      },
      {
        source: "/ai-tech",
        destination: "/category/ai-tech",
        permanent: true,
      },
      {
        source: "/startups-biz",
        destination: "/category/startups-biz",
        permanent: true,
      },
      {
        source: "/design-growth",
        destination: "/category/design-growth",
        permanent: true,
      },
      {
        source: "/tech-ai",
        destination: "/category/ai-tech",
        permanent: true,
      },
      {
        source: "/design",
        destination: "/category/design-growth",
        permanent: true,
      },
      {
        source: "/learn-grow",
        destination: "/category/startups-biz",
        permanent: true,
      },
      {
        source: "/career",
        destination: "/category/startups-biz",
        permanent: true,
      },
      {
        source: "/category/career",
        destination: "/category/startups-biz",
        permanent: true,
      },
      {
        source: "/education",
        destination: "/category/ai-tech",
        permanent: true,
      },
      {
        source: "/category/education",
        destination: "/category/design-growth",
        permanent: true,
      },
      {
        source: "/category/tech-ai",
        destination: "/category/ai-tech",
        permanent: true,
      },
      {
        source: "/category/design",
        destination: "/category/design-growth",
        permanent: true,
      },
      {
        source: "/category/learn-grow",
        destination: "/category/startups-biz",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/sw.js",
        headers: [
          {
            key: "Content-Type",
            value: "application/javascript; charset=utf-8",
          },
          {
            key: "Cache-Control",
            value: "no-cache, no-store, must-revalidate",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
