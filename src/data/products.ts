/**
 * Digital Products Catalogue for Design The Thought
 * Structured resources: Creator Templates, Digital Planners, Pinterest Kits, and AI Prompt Bundles.
 */

export type ProductCategory = 
  | "Creator Templates"
  | "Digital Planners"
  | "Pinterest Kits"
  | "AI Prompt Bundles";

export interface DigitalProduct {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  price: number;
  currency: string;
  category: ProductCategory;
  categorySlug: "creator-templates" | "digital-planners" | "pinterest-kits" | "ai-prompt-bundles";
  featured?: boolean;
  format: string;
  version: string;
  lastUpdated: string;
  badge?: string;
  highlights: string[];
  whatIsIncluded: {
    title: string;
    description: string;
  }[];
  specifications: {
    format: string;
    compatibility: string;
    delivery: string;
    license: string;
  };
}

export const productCategories: {
  name: ProductCategory;
  slug: "creator-templates" | "digital-planners" | "pinterest-kits" | "ai-prompt-bundles";
  description: string;
}[] = [
  {
    name: "Creator Templates",
    slug: "creator-templates",
    description: "Modular media kits, sponsorship pitch decks, and brand guideline frameworks for digital writers and independent creators.",
  },
  {
    name: "Digital Planners",
    slug: "digital-planners",
    description: "Minimalist Notion workspaces, asynchronous operating systems, and milestone roadmaps for solo builders and founders.",
  },
  {
    name: "Pinterest Kits",
    slug: "pinterest-kits",
    description: "High-contrast 2:3 vertical pin templates, editorial typography hierarchies, and batch layout grids engineered for organic reach.",
  },
  {
    name: "AI Prompt Bundles",
    slug: "ai-prompt-bundles",
    description: "Battle-tested prompt chains, few-shot system directives, and autonomous agent scratchpads for technical operators.",
  },
];

export const digitalProducts: DigitalProduct[] = [
  {
    slug: "editorial-creator-media-kit",
    title: "Editorial Creator Media Kit & Pitch Deck",
    subtitle: "A publication-grade sponsorship deck and media kit designed to secure high-value brand partnerships.",
    description: "Engineered specifically for technology writers, independent newsletter operators, and digital creators. Features clean editorial typography, structured audience demographic cards, multi-tier pricing grids, and case study modules without the bloated, colorful gradients of generic Canva templates.",
    price: 39,
    currency: "USD",
    category: "Creator Templates",
    categorySlug: "creator-templates",
    featured: true,
    badge: "Bestseller",
    format: "Figma (.fig) & Canva Pro Template",
    version: "2.1",
    lastUpdated: "November 2026",
    highlights: [
      "18 customizable editorial slides in 16:9 widescreen",
      "Audience demographic and analytical metric charts",
      "Sponsorship rate card with modular tier comparison",
      "Customizable case study and reader testimonial spreads",
      "Free commercial license for client & brand pitches",
    ],
    whatIsIncluded: [
      {
        title: "18 Publication-Grade Slide Layouts",
        description: "Includes masthead cover, editorial mission, audience demographics, sponsorship rates, deliverable options, and terms.",
      },
      {
        title: "Figma (.fig) Component Library",
        description: "Full auto-layout support with semantic color tokens and typography scale.",
      },
      {
        title: "Canva Pro One-Click Import Link",
        description: "Easily edit and export directly in your web browser with zero design software required.",
      },
      {
        title: "PDF Customization & Export Guide",
        description: "Step-by-step walkthrough covering typography pairing, analytics exporting, and pitch email scripts.",
      },
    ],
    specifications: {
      format: "Figma Component File (.fig) + Canva Direct Link",
      compatibility: "Figma (Desktop/Web), Canva (Free & Pro)",
      delivery: "Instant Digital Download (.zip)",
      license: "Single-User Commercial & Personal License",
    },
  },
  {
    slug: "notion-founder-operating-system",
    title: "Founder OS: Minimalist Notion Startup Hub",
    subtitle: "A unified asynchronous workspace for solo founders, micro-SaaS operators, and bootstrapped builders.",
    description: "Replace cluttered disconnected tools with a single clean, high-performance Notion system. Track runway, calculate unit economics (CAC, LTV, Gross Burn), manage product development milestones, and centralize customer interview notes within a distraction-free editorial interface.",
    price: 49,
    currency: "USD",
    category: "Digital Planners",
    categorySlug: "digital-planners",
    featured: true,
    badge: "Featured",
    format: "Notion Workspace Template",
    version: "1.4",
    lastUpdated: "November 2026",
    highlights: [
      "Unit economics and cash runway calculator database",
      "Product-Market Fit (PMF) survey synthesis pipeline",
      "Sprint & bug tracking database with Kanban views",
      "Investor updates & SAFE note dilution tracking",
      "Minimalist dark and light mode optimized layouts",
    ],
    whatIsIncluded: [
      {
        title: "Centralized Founder Dashboard",
        description: "Real-time snapshot of daily priorities, active sprints, runway alerts, and key operating metrics.",
      },
      {
        title: "Financial Modeling & Unit Economics Module",
        description: "Pre-configured formulas for calculating CAC, LTV, CAC Payback period, and net burn rate.",
      },
      {
        title: "Product Roadmap & Changelog Engine",
        description: "Streamlined workflow for managing user feedback, bug triaging, and public release notes.",
      },
      {
        title: "Documentation & SOP Library",
        description: "Curated templates for hiring contractors, investor briefings, and technical architecture records.",
      },
    ],
    specifications: {
      format: "Notion Direct Workspace Duplicate Link",
      compatibility: "Notion Free & Plus Accounts",
      delivery: "Instant Template Link Access",
      license: "Single-User Lifetime Operating License",
    },
  },
  {
    slug: "pinterest-editorial-growth-kit",
    title: "Pinterest Editorial Growth & Traffic Kit",
    subtitle: "30 high-converting vertical pin templates engineered for visual density and high click-through rates.",
    description: "Built strictly according to Pinterest's 2:3 aspect ratio (1000 × 1500 px) standards. Emphasizes clean editorial contrast, negative space, and typographic clarity to stop the mobile scroll without relying on cheap spammy gimmicks.",
    price: 29,
    currency: "USD",
    category: "Pinterest Kits",
    categorySlug: "pinterest-kits",
    featured: false,
    badge: "Popular",
    format: "Canva & Figma Templates (1000 × 1500 px)",
    version: "3.0",
    lastUpdated: "November 2026",
    highlights: [
      "30 distinct pin architectures (Listicles, Case Studies, Quotes, Infographics)",
      "Strict 2:3 vertical canvas for maximum algorithmic distribution",
      "High-contrast headline hierarchy readable in under 1.5 seconds",
      "Pre-selected editorial typography and earth-tone palette pairings",
      "Fully responsive and optimized for mobile discovery feeds",
    ],
    whatIsIncluded: [
      {
        title: "30 Vertical Pin Canvas Layouts",
        description: "Covers headline-first pins, step-by-step guides, resource roundups, and visual quote spreads.",
      },
      {
        title: "Batch Production Grid",
        description: "Figma auto-layout setup for batch-generating 10 pins in under 5 minutes.",
      },
      {
        title: "Pinterest SEO Keyword Strategy Guide",
        description: "Concise editorial handbook on pin titles, descriptions, board hierarchies, and search-intent tagging.",
      },
    ],
    specifications: {
      format: "Figma File (.fig) + Canva Direct Access Link",
      compatibility: "Figma, Canva Free & Pro",
      delivery: "Instant Digital Download (.zip)",
      license: "Commercial License for Unlimited Personal & Client Pin Production",
    },
  },
  {
    slug: "frontier-llm-prompt-architecture-pack",
    title: "Frontier LLM & Agent Prompt Architecture Pack",
    subtitle: "50+ production-tested prompt chains, system instructions, and RAG structuring directives.",
    description: "A disciplined technical library of prompts developed for Claude 3.5 Sonnet, GPT-4o, and Gemini 1.5 Pro. Focuses on deterministic coding workflows, few-shot schema extraction, tone calibration, hallucination mitigation, and autonomous agent tool-calling scaffolds.",
    price: 45,
    currency: "USD",
    category: "AI Prompt Bundles",
    categorySlug: "ai-prompt-bundles",
    featured: true,
    badge: "Technical",
    format: "Markdown (.md), JSON & System Prompt Snippets",
    version: "2.0",
    lastUpdated: "November 2026",
    highlights: [
      "50+ verified prompts categorized by engineering & research intent",
      "Strict XML/JSON schema formatting templates for predictable output",
      "Few-shot examples for preventing hallucination and sycophancy",
      "Agent system prompt scaffolds with tool-use validation hooks",
      "Compatible with Claude Projects, ChatGPT Custom GPTs, and API payloads",
    ],
    whatIsIncluded: [
      {
        title: "Modular Prompt Library (.md & .json)",
        description: "Clean text files organized by task: code refactoring, technical blogging, API design, and market analysis.",
      },
      {
        title: "Autonomous Agent Tool Calling Scaffolds",
        description: "System prompts engineered for multi-step reasoning, tool error recovery, and structured tool responses.",
      },
      {
        title: "Prompt Engineering Playbook",
        description: "Comprehensive PDF explaining chain-of-thought, system role anchoring, and temperature calibration.",
      },
    ],
    specifications: {
      format: "Raw Markdown (.md), JSON & PDF Handbook",
      compatibility: "Claude (Anthropic), ChatGPT (OpenAI), Gemini (Google), Local LLMs",
      delivery: "Instant Digital Download (.zip)",
      license: "Single-User Commercial License for Internal Production Use",
    },
  },
];

export function getProductBySlug(slug: string): DigitalProduct | undefined {
  return digitalProducts.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): DigitalProduct[] {
  return digitalProducts.filter((p) => p.categorySlug === categorySlug);
}

export function getFeaturedProducts(): DigitalProduct[] {
  return digitalProducts.filter((p) => p.featured);
}
