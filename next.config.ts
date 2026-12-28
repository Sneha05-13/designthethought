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
      // Legacy Learn stubs redirected to canonical chapters/articles
      {
        source: "/learn/web-development/html-css-modern-guide",
        destination: "/learn/web-development/html5-css3-responsive-layout-systems",
        permanent: true,
      },
      {
        source: "/learn/web-development/javascript-fundamentals-guide",
        destination: "/learn/web-development/modern-javascript-react-nextjs",
        permanent: true,
      },
      {
        source: "/learn/web-development/react-nextjs-beginner-guide",
        destination: "/learn/web-development/modern-javascript-react-nextjs",
        permanent: true,
      },
      {
        source: "/learn/tech-careers/how-to-become-a-developer",
        destination: "/learn/tech-careers/how-to-become-a-developer-roadmap",
        permanent: true,
      },
      {
        source: "/learn/tech-careers/frontend-vs-backend-vs-fullstack",
        destination: "/learn/tech-careers/engineering-roles-git-workflow",
        permanent: true,
      },
      {
        source: "/learn/tech-careers/developer-resume-portfolio",
        destination: "/learn/tech-careers/resumes-portfolios-case-studies",
        permanent: true,
      },
      {
        source: "/learn/build-projects/beginner-friendly-project-ideas",
        destination: "/learn/build-projects/10-beginner-project-ideas",
        permanent: true,
      },
      {
        source: "/learn/build-projects/build-developer-portfolio-tutorial",
        destination: "/learn/tech-careers/resumes-portfolios-case-studies",
        permanent: true,
      },
      {
        source: "/learn/digital-skills/canva-visual-design-guide",
        destination: "/learn/digital-skills/canva-visual-design-systems",
        permanent: true,
      },
      {
        source: "/learn/digital-skills/personal-branding-design-tokens",
        destination: "/learn/digital-skills/personal-brand-design-tokens",
        permanent: true,
      },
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
      // Consolidate duplicate AI Experiences into canonical My Journey logs
      {
        source: "/ai-hub/experiences",
        destination: "/my-journey",
        permanent: true,
      },
      {
        source: "/ai-hub/experiences/:slug",
        destination: "/my-journey/:slug",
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
