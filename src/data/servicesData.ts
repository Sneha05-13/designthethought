export type ServiceVisualKey = "website" | "landing" | "canva" | "ui";

export interface ServiceCategoryItem {
  id: ServiceVisualKey;
  code: string;
  title: string;
  description: string;
  included: string[];
  ctaLabel: string;
  inquiryTopic: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface SelectedWorkItem {
  id: string;
  badge: string;
  badgeTone: "personal" | "concept" | "future";
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  href?: string;
  linkLabel?: string;
}

export const serviceCategories: ServiceCategoryItem[] = [
  {
    id: "website",
    code: "01 · Web Builds",
    title: "Website Design & Development",
    description:
      "Fast, responsive websites structured cleanly from initial wireframe to production code—built around clear typography, readability, and long-term maintainability.",
    included: [
      "Business websites",
      "Portfolio websites",
      "Personal and creator websites",
      "Multi-page websites",
      "Website redesigns",
    ],
    ctaLabel: "Discuss This Service",
    inquiryTopic: "Website Design & Development",
  },
  {
    id: "landing",
    code: "02 · Conversion Focus",
    title: "Landing Page Design",
    description:
      "Focused single-page layouts designed to explain one offer clearly, guide visitors step by step, and encourage straightforward next actions without visual clutter.",
    included: [
      "Product launch landing pages",
      "Business landing pages",
      "Lead-generation pages",
      "Event and campaign landing pages",
    ],
    ctaLabel: "Discuss This Service",
    inquiryTopic: "Landing Page Design",
  },
  {
    id: "canva",
    code: "03 · Creative Collateral",
    title: "Canva Templates & Business Designs",
    description:
      "Editable, neatly organized Canva templates and brand visuals your team or business can update easily—helping social feeds, slides, and service menus stay consistent.",
    included: [
      "Instagram post and story templates",
      "Business promotional templates",
      "Price lists and service menus",
      "Presentation templates",
      "Basic brand kits and visual identity designs",
    ],
    ctaLabel: "Discuss This Service",
    inquiryTopic: "Canva Templates & Business Designs",
  },
  {
    id: "ui",
    code: "04 · Interface Craft",
    title: "UI Design & Digital Experiences",
    description:
      "Clean interface layouts, component systems, and multi-screen concepts shaped with intentional spacing, readable hierarchy, and accessible contrast across screen sizes.",
    included: [
      "Website UI design",
      "Dashboard interfaces",
      "Mobile app UI concepts",
      "Responsive interface design",
    ],
    ctaLabel: "Discuss This Service",
    inquiryTopic: "UI Design & Digital Experiences",
  },
];

export const serviceProcessSteps: ServiceProcessStep[] = [
  {
    step: "01",
    title: "Share Your Idea",
    description: "Tell me what you need—even if it starts as a rough outline or a few notes.",
  },
  {
    step: "02",
    title: "Discuss the Details",
    description:
      "We align on goals, core pages or deliverables, visual direction, and practical scope.",
  },
  {
    step: "03",
    title: "Design & Build",
    description:
      "Turning rough layouts into structured designs, templates, or responsive web interfaces.",
  },
  {
    step: "04",
    title: "Review & Deliver",
    description:
      "Walk through the completed work together, refine final details, and wrap up cleanly.",
  },
];

export const selectedWorkItems: SelectedWorkItem[] = [
  {
    id: "designthethought-platform",
    badge: "Personal Project · Live Build",
    badgeTone: "personal",
    title: "Design The Thought & Developer Toolkit",
    subtitle: "Independent publication, study library & 31 browser-based developer utilities",
    description:
      "A personal web design and Next.js engineering project built end-to-end with a custom light-blue editorial system, dark mode support, responsive navigation, and an integrated browser toolkit.",
    highlights: ["Next.js App Router", "Custom Editorial UI", "31 Client-Side Tools", "Responsive System"],
    href: "/ai-hub/experiences/building-contentian",
    linkLabel: "Read Project Build Notes",
  },
  {
    id: "editorial-canva-concept",
    badge: "Design Direction Concept",
    badgeTone: "concept",
    title: "Minimalist Editorial Brand & Launch System",
    subtitle: "Unified concept pairing a product landing layout with matching Canva collateral",
    description:
      "An internal design study showing how a cohesive typography pair, soft-slate palette, and modular grid carry cleanly from a responsive launch page into Instagram carousels and presentation slides.",
    highlights: ["Landing Page Layout", "Brand Color System", "Canva Story & Post Grid", "Slide Templates"],
    href: "/category/design-growth",
    linkLabel: "Explore Design Notes",
  },
];
