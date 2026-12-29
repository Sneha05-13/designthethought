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
      // Non-Learn destinations for legacy online-earning URLs (no chaining)
      {
        source: "/learn/online-earning/freelancing-for-beginners",
        destination: "/articles/freelance-digital-toolkit",
        permanent: true,
      },
      {
        source: "/learn/online-earning/selling-digital-products-blueprint",
        destination: "/articles/modern-side-hustles-digital-leverage",
        permanent: true,
      },
      {
        source: "/learn/online-earning",
        destination: "/category/startups-biz",
        permanent: true,
      },
      // LEARN_PAUSED: temporarily redirect /learn and all subpaths (including old chapter URLs) directly to /tech-articles
      {
        source: "/learn",
        destination: "/tech-articles",
        permanent: false,
      },
      {
        source: "/learn/:path*",
        destination: "/tech-articles",
        permanent: false,
      },
      // Overlapping AI Hub guides merged into full articles
      {
        source: "/ai-hub/guides/prompt-engineering",
        destination: "/articles/how-to-write-better-ai-prompts",
        permanent: true,
      },
      {
        source: "/ai-hub/guides/ai-workflows",
        destination: "/articles/building-your-first-ai-workflow",
        permanent: true,
      },
      // Consolidate duplicate AI Experiences & My Journey notes into /my-journey anchors
      {
        source: "/ai-hub/experiences",
        destination: "/my-journey",
        permanent: true,
      },
      {
        source: "/ai-hub/experiences/:slug",
        destination: "/my-journey#:slug",
        permanent: true,
      },
      {
        source: "/my-journey/:slug",
        destination: "/my-journey#:slug",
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
