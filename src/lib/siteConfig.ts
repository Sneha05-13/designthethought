/**
 * Site Configuration for Design The Thought
 * A modern digital platform focused on AI discovery, practical learning resources, and digital products.
 */

const defaultSiteUrl = "https://designthethought.com";

export const siteConfig = {
  name: "Design The Thought",
  shortName: "DesignTheThought",
  tagline: "Discover AI. Master Modern Skills. Build Digital Independence.",
  description:
    "A modern digital platform for AI discovery, practical learning resources for modern builders, and publication-grade digital products.",
  url: process.env.NEXT_PUBLIC_SITE_URL || defaultSiteUrl,
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-3C580VTTW3",
  contactEmail: "editor@designthethought.com",
  twitterHandle: "@designthethought",
  author: {
    name: "Design The Thought",
    role: "Editorial & Engineering Staff",
    bio: "Practitioner-tested analysis and learning guides covering frontier artificial intelligence, web development, and digital product craft.",
  },
  categories: [
    {
      name: "AI & Tech",
      slug: "ai-tech",
      description: "AI tools, machine learning breakthroughs, future tech, tutorials, and practical productivity systems.",
    },
    {
      name: "Startups & Biz",
      slug: "startups-biz",
      description: "Startup case studies, entrepreneurship, digital business models, side hustles, and growth strategies.",
    },
    {
      name: "Design & Growth",
      slug: "design-growth",
      description: "Canva tutorials, Pinterest marketing, UI/UX systems, graphic design tools, personal branding, and audience growth.",
    },
  ],
  navLinks: [
    { label: "Home", href: "/" },
    { label: "AI Hub", href: "/ai-hub" },
    { label: "Learn", href: "/learn" },
    { label: "Store", href: "/store" },
    { label: "About", href: "/about" },
  ],
  footerLinks: {
    pillars: [
      { label: "AI Hub Directory", href: "/ai-hub" },
      { label: "Learn Library", href: "/learn" },
      { label: "Digital Store", href: "/store" },
      { label: "About Platform", href: "/about" },
    ],
    learn: [
      { label: "Web Development", href: "/learn/web-development" },
      { label: "Tech Careers", href: "/learn/tech-careers" },
      { label: "Build Projects", href: "/learn/build-projects" },
      { label: "Digital Skills", href: "/learn/digital-skills" },
      { label: "Online Earning", href: "/learn/online-earning" },
    ],
    aiHub: [
      { label: "AI Tools Directory", href: "/ai-hub/tools" },
      { label: "AI Basics & LLMs", href: "/ai-hub/basics" },
      { label: "Practical AI Guides", href: "/ai-hub/guides" },
      { label: "Real Experiences", href: "/ai-hub/experiences" },
    ],
    store: [
      { label: "Creator Templates", href: "/store#creator-templates" },
      { label: "Founder Planners", href: "/store#digital-planners" },
      { label: "Pinterest Kits", href: "/store#pinterest-kits" },
      { label: "AI Prompt Packs", href: "/store#ai-prompt-bundles" },
    ],
    legal: [
      { label: "Contact Desk", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Use", href: "/terms" },
      { label: "Disclosure", href: "/disclosure" },
    ],
  },
  getCanonicalUrl(path: string = ""): string {
    const cleanPath = path.startsWith("/") ? path : `/${path}`;
    return `${this.url}${cleanPath === "/" ? "" : cleanPath}`;
  },
};
