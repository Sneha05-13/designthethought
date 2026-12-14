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
        source: "/ai-tech",
        destination: "/tech-articles?category=ai-tech",
        permanent: true,
      },
      {
        source: "/startups-biz",
        destination: "/tech-articles?category=startups-biz",
        permanent: true,
      },
      {
        source: "/design-growth",
        destination: "/tech-articles?category=design-growth",
        permanent: true,
      },
      {
        source: "/tech-ai",
        destination: "/tech-articles?category=ai-tech",
        permanent: true,
      },
      {
        source: "/design",
        destination: "/tech-articles?category=design-growth",
        permanent: true,
      },
      {
        source: "/learn-grow",
        destination: "/tech-articles?category=startups-biz",
        permanent: true,
      },
      {
        source: "/career",
        destination: "/tech-articles?category=startups-biz",
        permanent: true,
      },
      {
        source: "/category/career",
        destination: "/tech-articles?category=startups-biz",
        permanent: true,
      },
      {
        source: "/education",
        destination: "/tech-articles?category=ai-tech",
        permanent: true,
      },
      {
        source: "/category/education",
        destination: "/tech-articles?category=design-growth",
        permanent: true,
      },
      {
        source: "/category/tech-ai",
        destination: "/tech-articles?category=ai-tech",
        permanent: true,
      },
      {
        source: "/category/design",
        destination: "/tech-articles?category=design-growth",
        permanent: true,
      },
      {
        source: "/category/learn-grow",
        destination: "/tech-articles?category=startups-biz",
        permanent: true,
      },
      {
        source: "/category/ai-tech",
        destination: "/tech-articles?category=ai-tech",
        permanent: true,
      },
      {
        source: "/category/startups-biz",
        destination: "/tech-articles?category=startups-biz",
        permanent: true,
      },
      {
        source: "/category/design-growth",
        destination: "/tech-articles?category=design-growth",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
