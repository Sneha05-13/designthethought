export type StrategyPillarId =
  | "ai-tech"
  | "startups-biz"
  | "design-growth"
  | "my-journey";

export interface TopicKeywordCluster {
  pillar: StrategyPillarId;
  label: string;
  canonicalPath: string;
  searchIntent: string;
  coreTopics: string[];
  longTailOpportunities: string[];
  recommendedGuides: Array<{ title: string; href: string }>;
}

/**
 * Maintainable topic and realistic long-tail keyword strategy anchored in
 * published Design The Thought articles, AI Hub guides, Learn syllabi, and My Journey logs.
 */
export const SEO_TOPIC_STRATEGY: TopicKeywordCluster[] = [
  {
    pillar: "ai-tech",
    label: "AI & Tech",
    canonicalPath: "/category/ai-tech",
    searchIntent:
      "Informational and technical how/why queries across Artificial Intelligence, Generative AI, LLMs, Programming, Web Development, and Cybersecurity.",
    coreTopics: [
      "Artificial Intelligence & Generative AI",
      "Large Language Models (LLMs) & ChatGPT",
      "AI Agents & Workflow Automation",
      "Machine Learning & Deep Learning",
      "JavaScript, React.js & Next.js Web Development",
      "Frontend, Backend & REST APIs",
      "Cybersecurity, Data Privacy & Cloud Computing",
    ],
    longTailOpportunities: [
      "how do large language models generate responses step by step",
      "ai agent vs automation workflow architecture when to use each",
      "ai vs machine learning vs deep learning practical differences",
      "how browsers turn a url into a rendered webpage",
      "ai data privacy risks for students and small teams",
      "getting started with rest apis and full stack web architecture",
    ],
    recommendedGuides: [
      { title: "AI Hub: AI Explained & Tools", href: "/ai-hub" },
      { title: "How LLMs Generate Responses", href: "/articles/how-do-large-language-models-generate-responses" },
      { title: "AI Agents vs. Workflows", href: "/articles/should-you-build-an-ai-agent-or-workflow" },
      { title: "Developer Toolkit", href: "/developer-tools" },
    ],
  },
  {
    pillar: "startups-biz",
    label: "Startups & Biz",
    canonicalPath: "/category/startups-biz",
    searchIntent:
      "Research-oriented strategy queries covering SaaS business models, startup validation, product-market fit, funding, and customer acquisition.",
    coreTopics: [
      "Startups & Entrepreneurship",
      "SaaS Business Models & Pricing",
      "Product-Market Fit Validation",
      "Startup Funding & Venture Capital",
      "Digital Products & Distribution",
      "Marketing & Customer Acquisition",
    ],
    longTailOpportunities: [
      "how to validate a micro saas idea before writing code",
      "early stage customer acquisition channels without paid ads",
      "bootstrapping vs venture capital trade offs for software founders",
      "measuring real product market fit signals beyond vanity metrics",
      "how solo builders price digital products and recurring software",
    ],
    recommendedGuides: [
      { title: "Startups & Biz Editorial Index", href: "/category/startups-biz" },
      { title: "Building in Public with AI", href: "/articles/building-in-public-with-ai" },
      { title: "Freelancing Digital Toolkit", href: "/articles/freelance-digital-toolkit" },
      { title: "Solo Founder Micro-SaaS Playbook", href: "/articles/micro-saas-startup-playbook" },
    ],
  },
  {
    pillar: "design-growth",
    label: "Design & Growth",
    canonicalPath: "/category/design-growth",
    searchIntent:
      "Practical how-to queries on UI/UX design, typography, visual branding, Canva workflows, SEO fundamentals, Pinterest, and organic content growth.",
    coreTopics: [
      "UI/UX & Web Design Systems",
      "Typography & Graphic Design",
      "Branding & Personal Design Systems",
      "Canva & Visual Production Workflows",
      "Search Engine Optimization (SEO)",
      "Pinterest Marketing & Digital Content Growth",
    ],
    longTailOpportunities: [
      "personal design system typography and color tokens guide",
      "how to avoid generic templates in canva magic studio",
      "pinterest visual discovery strategy for independent publications",
      "technical seo checklist for modern web developers",
      "readable editorial web typography pairing principles",
    ],
    recommendedGuides: [
      { title: "Canva AI & Magic Studio Guide", href: "/articles/canva-magic-studio-review" },
      { title: "Personal Design Systems for Growth", href: "/articles/personal-branding-ui-design-systems" },
      { title: "Pinterest Visual Systems", href: "/articles/pinterest-visual-systems" },
      { title: "Frontend & CSS Developer Tools", href: "/developer-tools/frontend-css" },
    ],
  },
  {
    pillar: "my-journey",
    label: "My Journey",
    canonicalPath: "/my-journey",
    searchIntent:
      "First-hand experience and learning-in-public queries on HTML, CSS, JavaScript, C programming, Git/GitHub, app development, and building software projects.",
    coreTopics: [
      "Learning HTML, CSS & JavaScript",
      "C Programming Fundamentals",
      "Web & Mobile App Development (Flutter)",
      "Git, GitHub & Vercel Deployment",
      "Building Real Software Projects",
      "Developer Growth & Lessons Learned",
    ],
    longTailOpportunities: [
      "lessons from deploying my first nextjs website on vercel",
      "learning javascript logic after writing first alert box",
      "honest reflection on using ai coding assistants as a learner",
      "what breaks when shipping personal software projects",
    ],
    recommendedGuides: [
      { title: "My Journey Field Journal", href: "/my-journey" },
      { title: "Building Contentian Log", href: "/my-journey#building-contentian" },
      { title: "My Daily AI Engineering Workflow", href: "/my-journey#my-ai-workflow" },
      { title: "Developer Toolkit Utilities", href: "/developer-tools" },
    ],
  },
];

export const CATEGORY_SEO_META: Record<
  "ai-tech" | "startups-biz" | "design-growth",
  {
    seoTitle: string;
    seoDescription: string;
    headline: string;
    introParagraphs: string[];
    subtopics: Array<{ title: string; summary: string; href: string }>;
    relatedCategories: Array<{ label: string; slug: "ai-tech" | "startups-biz" | "design-growth"; summary: string }>;
  }
> = {
  "ai-tech": {
    seoTitle: "AI & Tech Articles — Artificial Intelligence, LLMs, Coding & Web Dev",
    seoDescription:
      "Question-based guides and deep dives on Artificial Intelligence, Generative AI, LLMs, ChatGPT, AI Agents, Machine Learning, JavaScript, Next.js, Cybersecurity, and Cloud Systems.",
    headline: "AI & Tech: How Modern Systems Actually Work",
    introParagraphs: [
      "Technology explanations work best when they answer the exact questions readers ask while building, studying, or evaluating software. This desk covers Artificial Intelligence, Generative AI, Large Language Models (LLMs), ChatGPT workflows, autonomous AI Agents, Machine Learning, and Cybersecurity without buzzword filler.",
      "Alongside AI fundamentals, you will find practical engineering guides on JavaScript, React.js, Next.js, frontend and backend architecture, REST APIs, cloud systems, and emerging developer tools—connecting conceptual explanations directly to hands-on study chapters.",
    ],
    subtopics: [
      {
        title: "Artificial Intelligence, LLMs & Generative AI",
        summary: "How transformer models predict tokens, why hallucinations happen, and where generative systems fit.",
        href: "/ai-hub/basics/what-are-large-language-models",
      },
      {
        title: "AI Agents, RAG & Practical Automation",
        summary: "Choosing between deterministic automation workflows and multi-step AI agent loops.",
        href: "/articles/should-you-build-an-ai-agent-or-workflow",
      },
      {
        title: "Cloud Computing & Modern Infrastructure",
        summary: "How cloud data centers, virtual machines, IaaS/PaaS/SaaS models, and CDNs power modern apps.",
        href: "/articles/what-is-cloud-computing",
      },
      {
        title: "AI Privacy, Security & API Architecture",
        summary: "How data is handled inside AI tools, key protection, latency, and cost guardrails.",
        href: "/articles/how-does-ai-use-your-personal-data",
      },
    ],
    relatedCategories: [
      {
        label: "Startups & Biz",
        slug: "startups-biz",
        summary: "How technical capabilities turn into sustainable SaaS models, validation loops, and growth.",
      },
      {
        label: "Design & Growth",
        slug: "design-growth",
        summary: "UI/UX craft, web typography, SEO architecture, and organic content distribution.",
      },
    ],
  },
  "startups-biz": {
    seoTitle: "Startups & Biz Articles — SaaS, Product-Market Fit, Strategy & Funding",
    seoDescription:
      "Research-backed essays on startups, SaaS business models, product-market fit, venture capital, digital products, customer acquisition, and sustainable business growth.",
    headline: "Startups & Biz: Strategy, SaaS & Sustainable Growth",
    introParagraphs: [
      "Building a product and building a durable business are two distinct crafts. This desk examines entrepreneurship, SaaS economics, startup funding tradeoffs, product-market fit signals, and repeatable customer acquisition with practical, research-oriented clarity.",
      "Whether you are launching an independent digital product, comparing bootstrapping against venture capital, or refining positioning for early adopters, each dispatch focuses on real operational mechanics rather than recycled hustle slogans.",
    ],
    subtopics: [
      {
        title: "Product Validation & Product-Market Fit",
        summary: "Separating polite user feedback from genuine demand before scaling engineering time.",
        href: "/articles/building-in-public-with-ai",
      },
      {
        title: "SaaS Models, Pricing & Digital Products",
        summary: "Structuring predictable recurring value, unit economics, and solo creator products.",
        href: "/articles/modern-side-hustles-digital-leverage",
      },
      {
        title: "Marketing, Customer Acquisition & Positioning",
        summary: "Building organic distribution loops across search, content, and developer communities.",
        href: "/category/design-growth",
      },
      {
        title: "Career Leverage & Independent Building",
        summary: "Building lean software workflows and solo freelance revenue outside traditional teams.",
        href: "/articles/freelance-digital-toolkit",
      },
    ],
    relatedCategories: [
      {
        label: "AI & Tech",
        slug: "ai-tech",
        summary: "Understand the AI models, developer stacks, and automation infrastructure behind modern startups.",
      },
      {
        label: "Design & Growth",
        slug: "design-growth",
        summary: "Turn product clarity into visual identity, high-converting UI, and search visibility.",
      },
    ],
  },
  "design-growth": {
    seoTitle: "Design & Growth Articles — UI/UX, Typography, Branding, SEO & Canva",
    seoDescription:
      "Practical guides on UI/UX design, web design systems, typography, visual branding, Canva workflows, SEO strategy, Pinterest marketing, and organic content growth.",
    headline: "Design & Growth: Craft, Clarity & Organic Reach",
    introParagraphs: [
      "Good design makes complex technology welcoming, and thoughtful distribution helps useful work get found without paid noise. This desk explores UI/UX systems, web design, typography, graphic branding, Canva production workflows, and search-friendly content creation.",
      "Every essay bridges aesthetics and measurable discovery—covering personal design tokens, avoiding template sameness, Pinterest visual discovery, and technical SEO habits built directly into how independent publications grow.",
    ],
    subtopics: [
      {
        title: "UI/UX Design Systems & Web Typography",
        summary: "Establishing spacing scales, color hierarchy, and readable editorial typography tokens—plus free CSS & WCAG contrast tools.",
        href: "/developer-tools/frontend-css",
      },
      {
        title: "Canva Workflows & Custom Business Kits",
        summary: "Using Magic Studio efficiently for multi-format publishing without generic sameness—or exploring custom Canva templates.",
        href: "/services/canva-templates",
      },
      {
        title: "SEO & Searchable Content Architecture",
        summary: "Structuring topic clusters, intent-driven headlines, and clean crawlable web pages.",
        href: "/tech-articles",
      },
      {
        title: "Pinterest & Independent Audience Growth",
        summary: "Evergreen visual distribution strategies and consistent personal brand positioning.",
        href: "/articles/pinterest-visual-systems",
      },
    ],
    relatedCategories: [
      {
        label: "AI & Tech",
        slug: "ai-tech",
        summary: "Explore web engineering fundamentals and AI tools shaping modern creative workflows.",
      },
      {
        label: "Startups & Biz",
        slug: "startups-biz",
        summary: "Connect visual craft and organic reach directly to product validation and SaaS strategy.",
      },
    ],
  },
};
