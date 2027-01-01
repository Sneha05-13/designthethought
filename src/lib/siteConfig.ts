/**
 * Site Configuration for Design The Thought
 * Minimal editorial technology and AI publication.
 */

const defaultSiteUrl = "https://designthethought.com";

export const siteConfig = {
  name: "Design The Thought",
  shortName: "DesignTheThought",
  tagline: "From an idea to something that actually works.",
  subTagline: "AI, Code, Technology & Creativity.",
  description:
    "AI, Code, Technology & Creativity. Learn something useful, understand how technology works, discover practical AI tools, build real digital projects, and use free developer tools.",
  url: process.env.NEXT_PUBLIC_SITE_URL || defaultSiteUrl,
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-3C580VTTW3",
  contactEmail: "outofcuriositymind@gmail.com",
  twitterHandle: "@designthethought",
  mediumUrl: "https://medium.com/@learnwithme24",
  author: {
    name: "Design The Thought",
    role: "Editorial & Engineering Desk",
    bio: "Independent digital writer and self-taught developer documenting artificial intelligence, web development (HTML, CSS, JavaScript, React, Next.js), software building, and browser-based developer tools.",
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
    { label: "Build & Code", href: "/build-and-code" },
    { label: "Tech Explained", href: "/tech-explained" },
    { label: "Free Tools", href: "/developer-tools" },
    { label: "Design Studio", href: "/design-studio" },
  ],
  socialLinks: [
    { label: "Medium", href: "https://medium.com/@learnwithme24" },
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
