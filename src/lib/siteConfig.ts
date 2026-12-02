/**
 * Site Configuration for Design The Thought
 * Minimal editorial technology and AI publication.
 */

const defaultSiteUrl = "https://designthethought.com";

export const siteConfig = {
  name: "Design The Thought",
  shortName: "DesignTheThought",
  tagline: "Stay Curious. Discover More.",
  description:
    "Explore technology, understand artificial intelligence and discover ideas that inspire you to think differently.",
  url: process.env.NEXT_PUBLIC_SITE_URL || defaultSiteUrl,
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-3C580VTTW3",
  contactEmail: "editor@designthethought.com",
  twitterHandle: "@designthethought",
  author: {
    name: "Design The Thought",
    role: "Editorial & Engineering Desk",
    bio: "Clear writing on artificial intelligence, computer science, web architecture, and lessons learned from building software.",
  },
  categories: [
    {
      name: "AI & Tech",
      slug: "ai-tech",
      description: "AI tools, machine learning breakthroughs, software engineering, and emerging technology.",
    },
    {
      name: "Startups & Biz",
      slug: "startups-biz",
      description: "Lean software economics, building online products, and practical founder lessons.",
    },
    {
      name: "Design & Growth",
      slug: "design-growth",
      description: "Minimal visual craft, design systems, interface typography, and thoughtful growth.",
    },
  ],
  navLinks: [
    { label: "Home", href: "/" },
    { label: "AI Hub", href: "/ai-hub" },
    { label: "Tech Articles", href: "/tech-articles" },
    { label: "My Journey", href: "/my-journey" },
  ],
  socialLinks: [
    { label: "X / Twitter", href: "https://twitter.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "GitHub", href: "https://github.com" },
  ],
  legalLinks: [
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
  getCanonicalUrl(path: string = ""): string {
    const cleanPath = path.startsWith("/") ? path : `/${path}`;
    return `${this.url}${cleanPath === "/" ? "" : cleanPath}`;
  },
};
