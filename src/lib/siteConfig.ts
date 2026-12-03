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
  techSubcategories: [
    {
      name: "AI & Tech",
      slug: "ai-tech",
      description:
        "Question-based articles on Artificial Intelligence, Generative AI, LLMs, ChatGPT, AI Agents, Machine Learning, Automation, Cybersecurity, and Emerging Tech.",
    },
    {
      name: "Startups & Biz",
      slug: "startups-biz",
      description:
        "Research-based insights on Startups, Business Strategies, Funding, Venture Capital, SaaS, Product-Market Fit, Marketing, and Customer Acquisition.",
    },
    {
      name: "Design & Growth",
      slug: "design-growth",
      description:
        "Creative and practical guides on UI/UX, Web & Graphic Design, Branding, Typography, Canva, Content Creation, SEO, Pinterest, and Digital Products.",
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
