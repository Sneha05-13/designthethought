export type ServiceVisualKey = "website" | "landing" | "canva" | "ui";

export type ServicePageSlug =
  | "website-design-development"
  | "landing-page-design"
  | "canva-templates"
  | "ui-design";

export interface ServiceCategoryItem {
  id: ServiceVisualKey;
  slug: ServicePageSlug;
  href: string;
  code: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  h1: string;
  introParagraphs: string[];
  description: string;
  included: string[];
  deliverablesDetail: string[];
  suitableFor: Array<{ title: string; summary: string }>;
  projectTypes: Array<{ title: string; summary: string }>;
  processSteps: Array<{ step: string; title: string; description: string }>;
  intentCallout?: {
    title: string;
    paragraphs: string[];
    futureCategoriesNote: string;
  };
  examples: Array<{
    badge: string;
    title: string;
    summary: string;
    href?: string;
    linkLabel?: string;
  }>;
  relatedGuides: Array<{ title: string; summary: string; href: string }>;
  faqs: Array<{ question: string; answer: string }>;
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
    slug: "website-design-development",
    href: "/services/website-design-development",
    code: "01 · Web Builds",
    title: "Website Design & Development",
    seoTitle: "Website Design & Development Services",
    metaDescription:
      "Remote business websites, personal portfolios, multi-page builds, and website redesigns focused on speed, clean typography, and mobile clarity.",
    primaryKeyword: "website design and development services",
    secondaryKeywords: [
      "business website design",
      "small business website development",
      "personal portfolio website design",
      "website redesign services",
    ],
    h1: "Website Design & Development Services Built for Clarity",
    introParagraphs: [
      "A clear website gives visitors immediate confidence in what you offer without forcing them through slow pages, cluttered menus, or generic templates. Every website project blends thoughtful interface design with clean, responsive frontend implementation built to work smoothly on desktop and mobile screens.",
      "Collaborations run remotely—you share your goals and content direction over email, and we work together step by step from early structure to final launch-ready files.",
    ],
    description:
      "Fast, responsive websites structured cleanly from initial wireframe to production code—built around clear typography, readability, and long-term maintainability.",
    included: [
      "Business websites",
      "Portfolio websites",
      "Personal and creator websites",
      "Multi-page websites",
      "Website redesigns",
    ],
    deliverablesDetail: [
      "Responsive layout engineered across mobile, tablet, and desktop viewports",
      "Clean page hierarchy with semantic headings, readable fonts, and accessible contrast",
      "On-page SEO essentials (clean page titles, meta descriptions, canonical URLs, and Open Graph tags)",
      "Fast asset structure free from unnecessary heavy scripts or bloated page builders",
      "Organized source handoff and practical guidance for updating content cleanly",
    ],
    suitableFor: [
      {
        title: "Small Businesses & Solo Founders",
        summary:
          "Teams needing a dependable company website that explains services clearly and connects visitors to email or contact inquiries.",
      },
      {
        title: "Creators, Writers & Builders",
        summary:
          "Independent professionals seeking a calm portfolio, editorial showcase, or personal home online outside social platforms.",
      },
      {
        title: "Outdated Existing Sites",
        summary:
          "Owners whose current pages feel cramped on mobile, visually dated, or awkward to navigate and read.",
      },
      {
        title: "Focused Service Providers",
        summary:
          "Consultants, educators, and studios wanting multi-page authority structured around distinct offerings.",
      },
    ],
    projectTypes: [
      {
        title: "Business & Service Websites",
        summary:
          "Home, About, Services, and Contact pages tailored to communicate offerings honestly and turn reader trust into direct inquiries.",
      },
      {
        title: "Portfolio & Personal Websites",
        summary:
          "Structured project highlights, bio storytelling, and clean reading typography designed to represent independent work professionally.",
      },
      {
        title: "Multi-Page Content & Resource Sites",
        summary:
          "Categorized editorial layouts or structured guides built with Next.js and App Router conventions for clean navigation.",
      },
      {
        title: "Website Redesigns & Visual Refresh",
        summary:
          "Reorganizing layout rhythm, spacing, color contrast, and mobile navigation while keeping your core URLs and message intact.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Share Your Idea",
        description:
          "Send what your website needs to accomplish, which pages you have in mind, and any links you already like.",
      },
      {
        step: "02",
        title: "Discuss the Details",
        description:
          "We outline your site structure, content requirements, responsive priorities, and realistic scope together over email.",
      },
      {
        step: "03",
        title: "Design & Build",
        description:
          "Layouts take shape visually before building clean, accessible responsive pages tested across phone and laptop viewports.",
      },
      {
        step: "04",
        title: "Review & Deliver",
        description:
          "Walk through live previews together, polish spacing and copy details, and finalize delivery or deployment readiness.",
      },
    ],
    examples: [
      {
        badge: "Personal Project · Live Build",
        title: "Design The Thought Platform",
        summary:
          "Full-stack Next.js App Router editorial publication combining multi-category archives, dark mode, search, and custom design tokens.",
        href: "/ai-hub/experiences/building-contentian",
        linkLabel: "Read Project Build Notes",
      },
      {
        badge: "Personal Project · Utility Suite",
        title: "Developer Toolkit Web Section",
        summary:
          "Structured 36-route web application with clean navigation hierarchy, keyboard-friendly forms, and responsive desktop/mobile tools.",
        href: "/developer-tools",
        linkLabel: "Explore Live Toolkit",
      },
    ],
    relatedGuides: [
      {
        title: "Design Systems for Digital Growth",
        summary: "How locked font pairings, spacing scales, and calm color contrast elevate web credibility.",
        href: "/articles/personal-branding-ui-design-systems",
      },
      {
        title: "Building Design The Thought With AI & Next.js",
        summary: "Behind-the-scenes build log on organizing routes, layouts, and static SEO hygiene.",
        href: "/ai-hub/experiences/building-contentian",
      },
    ],
    faqs: [
      {
        question: "Do you design only, or handle frontend code development too?",
        answer:
          "Both can be handled together. Projects cover visual page structure and responsive HTML/CSS/TypeScript or Next.js frontend builds so the final site matches the intended layout closely.",
      },
      {
        question: "Are website projects worked on remotely?",
        answer:
          "Yes. All website design and development collaborations run remotely via email communication and shared preview links—no location restrictions apply.",
      },
      {
        question: "Can you redesign an existing website without breaking what already works?",
        answer:
          "Yes. A redesign can refresh typography, visual hierarchy, and mobile usability while preserving important existing URLs and page topics.",
      },
      {
        question: "What should I prepare before requesting a website quote?",
        answer:
          "A rough list of pages you need (for example Home, About, Services, Contact), a few sentences about your business or audience, and 1–2 websites whose calm style or layout you like are plenty to start.",
      },
    ],
    ctaLabel: "Discuss This Service",
    inquiryTopic: "Website Design & Development",
  },
  {
    id: "landing",
    slug: "landing-page-design",
    href: "/services/landing-page-design",
    code: "02 · Conversion Focus",
    title: "Landing Page Design",
    seoTitle: "Landing Page Design Services — Launch UI",
    metaDescription:
      "Focused product launch, business, lead-generation, and event landing pages designed cleanly for clarity, mobile readability, and next-step action.",
    primaryKeyword: "landing page design services",
    secondaryKeywords: [
      "business landing page design",
      "product launch landing page",
      "lead-generation landing page",
      "conversion-focused landing page design",
    ],
    h1: "Landing Page Design Services for Clear, Focused Launches",
    introParagraphs: [
      "When visitors arrive from search results, social posts, or a campaign link, a full multi-menu website can scatter their attention. A dedicated landing page focuses everything on one clear story: what the offer is, who it helps, how it works, and how to take the next step.",
      "Available remotely for creators, software builders, and small businesses, each landing page balances clear copy flow, crisp mobile layout spacing, and trustworthy visual presentation—without misleading urgency gimmicks.",
    ],
    description:
      "Focused single-page layouts designed to explain one offer clearly, guide visitors step by step, and encourage straightforward next actions without visual clutter.",
    included: [
      "Product launch landing pages",
      "Business landing pages",
      "Lead-generation pages",
      "Event and campaign landing pages",
    ],
    deliverablesDetail: [
      "Clear above-the-fold hero headline, supporting explanation, and distraction-free primary CTA",
      "Logical section flow covering problem, capabilities, visual preview, FAQs, and contact action",
      "Custom visual feature cards or lightweight interface mockups matching your brand colors",
      "Clean desktop and mobile responsive build or design specifications ready for launch",
      "Basic SEO title, meta description, heading order, and Open Graph preview framing",
    ],
    suitableFor: [
      {
        title: "Software & Tool Launches",
        summary:
          "Builders introducing a new web app, utility, or digital product who need visitors to grasp value in seconds.",
      },
      {
        title: "Service Offers & Lead Capture",
        summary:
          "Small businesses running campaigns that need one clear page leading to email or booking inquiries.",
      },
      {
        title: "Workshops, Events & Releases",
        summary:
          "Organizers sharing schedules, speaker highlights, FAQs, and registration directions on a single shareable URL.",
      },
      {
        title: "Waitlists & Early Idea Validation",
        summary:
          "Founders testing an early product direction with a clean informational page before building a massive website.",
      },
    ],
    projectTypes: [
      {
        title: "Product Launch Landing Pages",
        summary:
          "Benefit-led hero framing, feature breakdowns, interactive visual previews, and clear next-step actions.",
      },
      {
        title: "Business & Local Service Pages",
        summary:
          "Single-page introductions tailored to help prospective customers verify credibility and send an inquiry quickly.",
      },
      {
        title: "Lead-Generation & Resource Pages",
        summary:
          "Focused value explanation paired with structured FAQ answers that resolve common objections before contact.",
      },
      {
        title: "Event & Campaign Micro-Sites",
        summary:
          "Clean agenda, overview, and callout layouts designed to stay scannable on phones when shared on social feeds.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Share Your Idea",
        description:
          "Tell me about the product, offer, or campaign you are launching and the single main action visitors should take.",
      },
      {
        step: "02",
        title: "Discuss the Details",
        description:
          "We align on section order, headline angle, visual hierarchy, and whether you need UI design alone or responsive HTML/Next.js code.",
      },
      {
        step: "03",
        title: "Design & Build",
        description:
          "Crafting clean above-the-fold framing, benefit sections, mobile breakpoints, and interactive CTA flow.",
      },
      {
        step: "04",
        title: "Review & Deliver",
        description:
          "Refine copy alignment, spacing, and mobile contrast together before final handoff.",
      },
    ],
    examples: [
      {
        badge: "Design Direction Concept",
        title: "Focused Product Launch Page Structure",
        summary:
          "Editorial white and soft-blue landing page layout guiding visitors cleanly from headline sketch to interactive CTA flow.",
        href: "/services",
        linkLabel: "View Services Overview Structure",
      },
      {
        badge: "Personal Project · Live Section",
        title: "Developer Toolkit Hub Page",
        summary:
          "Single-entry landing experience introducing 31 browser tools with instant search, privacy badges, and category routing.",
        href: "/developer-tools",
        linkLabel: "Inspect Toolkit Landing Layout",
      },
    ],
    relatedGuides: [
      {
        title: "How to Build a Memorable Brand for Your Small Business",
        summary: "Why clear positioning and honest website messaging outperform generic corporate clichés.",
        href: "/articles/how-to-build-a-memorable-brand",
      },
      {
        title: "WCAG Color Contrast Checker Tool",
        summary: "Verify button and headline contrast before finalizing your landing page palette.",
        href: "/developer-tools/frontend-css/color-contrast-checker",
      },
    ],
    faqs: [
      {
        question: "How is a landing page different from a full website?",
        answer:
          "A multi-page website introduces your whole organization across several navigation sections, whereas a landing page is tailored around one focused offer or launch campaign so visitors move cleanly toward a single goal.",
      },
      {
        question: "Can you help organize the section structure if I only have rough notes?",
        answer:
          "Yes. We can map your rough bullet points into a logical headline, benefit breakdown, visual preview, and FAQ sequence during our initial discussion.",
      },
      {
        question: "Are mobile layouts prioritized on landing pages?",
        answer:
          "Yes. Most campaign and search clicks arrive on mobile screens, so headline sizing, spacing, button reachability, and scroll clarity are structured mobile-first.",
      },
      {
        question: "Do landing page builds rely on bloated templates?",
        answer:
          "No. Layouts are structured intentionally around your content rather than forcing your message into overcrowded third-party page templates.",
      },
    ],
    ctaLabel: "Discuss This Service",
    inquiryTopic: "Landing Page Design",
  },
  {
    id: "canva",
    slug: "canva-templates",
    href: "/services/canva-templates",
    code: "03 · Creative Collateral",
    title: "Canva Templates & Business Designs",
    seoTitle: "Custom Canva Template Design Services",
    metaDescription:
      "Custom editable Canva templates for small businesses—Instagram kits, promotional graphics, price lists, menus, pitch decks, and starter brand kits.",
    primaryKeyword: "custom Canva template design services",
    secondaryKeywords: [
      "Canva templates for business",
      "editable Canva templates",
      "Instagram templates for small business",
      "price list templates",
      "presentation templates",
    ],
    h1: "Custom Canva Template Design Services for Businesses & Creators",
    introParagraphs: [
      "Small businesses and independent creators often waste hours tweaking fonts and margins every time they need an Instagram announcement, updated service menu, or client slide deck. Custom-designed editable Canva templates give you reusable brand layouts where updating text or photos takes seconds—without looking like recycled default presets.",
      "Every Canva design project is created specifically around your brand palette, typography, and business offerings through remote collaboration, so your team walks away with organized editable Canva links ready for ongoing reuse.",
    ],
    description:
      "Editable, neatly organized Canva templates and brand visuals your team or business can update easily—helping social feeds, slides, and service menus stay consistent.",
    included: [
      "Instagram post and story templates",
      "Business promotional templates",
      "Price lists and service menus",
      "Presentation templates",
      "Basic brand kits and visual identity designs",
    ],
    intentCallout: {
      title: "Important Distinction: Custom Design Service (Not a Pre-Made Download Store)",
      paragraphs: [
        "If you searched for Canva templates today, notice the difference clearly: this page offers custom Canva template design services tailored to your brand—it is not currently a marketplace of pre-made downloadable packs.",
        "Instead of selling generic one-size-fits-all downloads used by thousands of accounts, each project is designed directly to match your business colors, tone, and actual content needs, and shared cleanly as editable Canva template links.",
      ],
      futureCategoriesNote:
        "If curated ready-to-use Canva template collections (such as Small Business Instagram Packs, Service Menus & Price Lists, and Minimal Pitch Decks) are introduced later, they will live in a dedicated template showcase directory.",
    },
    deliverablesDetail: [
      "Editable Canva template links organized clearly by format (square posts, portrait pins, stories, or slides)",
      "Consistent color roles, paired typography, and locked spacing grids inside your layouts",
      "Placeholder copy prompts showing exactly what length works best per block",
      "Starter Brand Kit summary sheet documenting HEX codes and font pairing guidance",
    ],
    suitableFor: [
      {
        title: "Small Businesses & Local Shops",
        summary:
          "Salons, studios, cafes, and service providers needing crisp price lists, service menus, or promotional graphics they can edit themselves.",
      },
      {
        title: "Creators & Educators",
        summary:
          "Writers, coaches, and solo educators wanting consistent carousel layouts, quote cards, or slide decks.",
      },
      {
        title: "Early Brands Without a Dedicated Designer",
        summary:
          "Teams needing a tidy starter brand kit and reusable Canva graphics without complex desktop illustration software.",
      },
      {
        title: "Teams Tired of Generic Template Sameness",
        summary:
          "Accounts wanting bespoke calm visual restraint instead of overused default Canva stickers and busy gradients.",
      },
    ],
    projectTypes: [
      {
        title: "Instagram Post & Story Kits",
        summary:
          "Multi-slide educational carousels, announcement posts, testimonial frames, and matching vertical story layouts.",
      },
      {
        title: "Business Promotional & Flyer Designs",
        summary:
          "Seasonal offer cards, service highlights, event posters, and clean promotional banners ready for digital or print use.",
      },
      {
        title: "Price Lists & Service Menus",
        summary:
          "Scannable tabular and card layouts for treatment menus, studio packages, and tiered service sheets.",
      },
      {
        title: "Presentation Decks & Starter Brand Kits",
        summary:
          "Cohesive cover, content, data, and closing slide layouts alongside starter logo typography and brand color sheets.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Share Your Idea",
        description:
          "Tell me which Canva formats you need (Instagram kits, menus, slides, or brand visuals) and your brand mood.",
      },
      {
        step: "02",
        title: "Discuss the Details",
        description:
          "We confirm dimensions, slide or template count, colors/fonts (if already chosen), and sample wording.",
      },
      {
        step: "03",
        title: "Design & Build",
        description:
          "I craft custom editable layouts inside Canva with balanced whitespace, readable typography, and consistent alignment.",
      },
      {
        step: "04",
        title: "Review & Deliver",
        description:
          "Inspect the preview slides together, adjust layout spacing if needed, and receive your editable Canva links.",
      },
    ],
    examples: [
      {
        badge: "Design Direction Concept",
        title: "Editorial Social & Brand Kit Concept",
        summary:
          "A cohesive template direction pairing locked heading typography, calm sky-neutral palettes, and balanced grid margins across posts and slides.",
        href: "/articles/canva-magic-studio-review",
        linkLabel: "Read Our Canva Workflow Guide",
      },
      {
        badge: "Editorial Study · Live Guide",
        title: "Pinterest Visual Discovery Systems",
        summary:
          "Typography and vertical layout principles guiding how multi-format templates maintain clear scannability on dense feeds.",
        href: "/articles/pinterest-visual-systems",
        linkLabel: "Read Visual Systems Guide",
      },
    ],
    relatedGuides: [
      {
        title: "Canva AI & Magic Studio: Strengths & Limits",
        summary: "Practical habits to avoid recognizable generic template sameness in Canva.",
        href: "/articles/canva-magic-studio-review",
      },
      {
        title: "Color Palette Generator Tool",
        summary: "Explore balanced HEX, RGB, and HSL brand swatches before briefing your Canva kit.",
        href: "/developer-tools/frontend-css/color-palette-generator",
      },
    ],
    faqs: [
      {
        question: "Do you sell instant downloadable template packs here?",
        answer:
          "No. Currently, Design The Thought offers custom Canva template design tailored around your brand rather than a store of pre-made generic downloads.",
      },
      {
        question: "Will I be able to edit text, images, and colors myself afterward?",
        answer:
          "Yes. All custom templates are built inside Canva and handed off as editable template links so you can swap headlines, photos, or prices anytime on free or Pro Canva accounts (while keeping any optional Pro-only stock elements noted clearly).",
      },
      {
        question: "Can my Canva templates match my website design style?",
        answer:
          "Yes. Sharing your existing website URL or brand palette lets us align font choices, spacing, and color hierarchy cleanly between your site and social templates.",
      },
      {
        question: "What kind of business templates can be designed?",
        answer:
          "Instagram posts and stories, promotional graphics, multi-page price lists, service menus, pitch or workshop presentation decks, and clean starter brand kits.",
      },
    ],
    ctaLabel: "Discuss This Service",
    inquiryTopic: "Canva Templates & Business Designs",
  },
  {
    id: "ui",
    slug: "ui-design",
    href: "/services/ui-design",
    code: "04 · Interface Craft",
    title: "UI Design & Digital Experiences",
    seoTitle: "Website & App UI Design Services",
    metaDescription:
      "Remote website UI design, dashboard layouts, mobile app concepts, and responsive interface systems built with clean spacing and readable hierarchy.",
    primaryKeyword: "website UI design services",
    secondaryKeywords: [
      "dashboard UI design",
      "mobile app UI concepts",
      "responsive interface design",
      "digital product UI design",
    ],
    h1: "Website, Dashboard & Product UI Design Services",
    introParagraphs: [
      "Complex web apps, SaaS dashboards, and mobile tools only feel effortless when every button, filter bar, table, and typography scale has a deliberate visual job. Thoughtful UI design removes confusion before engineering begins—making interfaces legible in bright daylight, comfortable on small phones, and predictable across every view.",
      "Offered remotely for solo developers, early product builders, and small teams, interface design covers website UI architecture, dashboard layouts, mobile concepts, and cohesive multi-screen component systems.",
    ],
    description:
      "Clean interface layouts, component systems, and multi-screen concepts shaped with intentional spacing, readable hierarchy, and accessible contrast across screen sizes.",
    included: [
      "Website UI design",
      "Dashboard interfaces",
      "Mobile app UI concepts",
      "Responsive interface design",
    ],
    deliverablesDetail: [
      "Clear design tokens covering spacing scales, typography hierarchy, light/dark surface contrast, and interactive states",
      "Structured desktop and mobile breakpoint views showing navigation, empty states, and forms cleanly",
      "Accessible contrast verification (WCAG AA readability focus for body copy and controls)",
      "Developer-friendly specs and optionally ready Tailwind/Next.js frontend layout structure",
    ],
    suitableFor: [
      {
        title: "Developers Building SaaS or Tools",
        summary:
          "Engineers with solid backend logic who want cleaner interface layouts, navigation flow, and visual hierarchy.",
      },
      {
        title: "Early Startup Founders",
        summary:
          "Teams preparing realistic UI concepts and desktop/mobile screens before committing engineering sprints.",
      },
      {
        title: "Web Apps Needing Cleanup",
        summary:
          "Dashboards or utilities that grew feature-by-feature and now feel crowded, inconsistent, or hard to scan.",
      },
      {
        title: "Digital Publications & Content Platforms",
        summary:
          "Content-heavy products balancing article legibility, search discovery, and light/dark UI clarity.",
      },
    ],
    projectTypes: [
      {
        title: "Website & Editorial UI Systems",
        summary:
          "Modular page headers, card grids, navigation patterns, and calm reading views tailored to brand identity.",
      },
      {
        title: "Dashboard & Analytics Interfaces",
        summary:
          "Structured sidebars, clean metric rows, filter toolbars, and scannable tables free of unnecessary visual noise.",
      },
      {
        title: "Mobile App UI Concepts",
        summary:
          "Core onboarding, feed, detail, and action flows mapped cleanly for comfortable thumb reachability.",
      },
      {
        title: "Responsive Refactoring & Component Polish",
        summary:
          "Unifying borders, hover/focus states, responsive breakpoints, and light/dark theme harmony across existing views.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Share Your Idea",
        description:
          "Outline the screens, user flows, or existing product views you want designed or cleaned up.",
      },
      {
        step: "02",
        title: "Discuss the Details",
        description:
          "We clarify key user tasks, desktop vs. mobile priorities, and the design deliverables or code specs you expect.",
      },
      {
        step: "03",
        title: "Design & Build",
        description:
          "Establishing color contrast, typography scale, reusable components, and clear responsive screen states.",
      },
      {
        step: "04",
        title: "Review & Deliver",
        description:
          "Walk through screen flows and edge cases (empty/error states) before final design or frontend handoff.",
      },
    ],
    examples: [
      {
        badge: "Personal Project · Live Interface",
        title: "Developer Toolkit UI (31 Browser Utilities)",
        summary:
          "Consistent split-pane editors, live CSS generators, schema diagrams, and accessible error banners built with a calm editorial UI system.",
        href: "/developer-tools",
        linkLabel: "Try Live UI Interfaces",
      },
      {
        badge: "Editorial Study · Design System",
        title: "Light & Soft-Blue Publication UI Architecture",
        summary:
          "Documented approach pairing bundled typography, four core surface tokens, and accessible contrast rules across screens.",
        href: "/articles/personal-branding-ui-design-systems",
        linkLabel: "Read UI System Essay",
      },
    ],
    relatedGuides: [
      {
        title: "Personal Brand Design Systems: Typography, Color & Grids",
        summary: "Four core UI tokens that keep web products calm, fast, and recognizable.",
        href: "/articles/personal-branding-ui-design-systems",
      },
      {
        title: "Frontend & CSS Developer Tools",
        summary: "Free WCAG Contrast Checker, Flexbox Playground, and Box Shadow UI helpers.",
        href: "/developer-tools/frontend-css",
      },
    ],
    faqs: [
      {
        question: "Do UI design deliverables consider real CSS implementation?",
        answer:
          "Yes. Layouts are designed with real CSS spacing, responsive breakpoints, readable line lengths, and accessible keyboard focus states in mind rather than impractical decorative concepts.",
      },
      {
        question: "Can you design dashboard or web-app UI without a full redesign of the whole brand?",
        answer:
          "Yes. UI cleanup often keeps your existing logo and core accent color while improving layout hierarchy, spacing, table readability, and control consistency.",
      },
      {
        question: "Do you include empty, loading, and mobile screen states?",
        answer:
          "Yes. Clean interfaces account for realistic content lengths, narrow phone viewports, and clear empty or error states alongside ideal views.",
      },
      {
        question: "Can UI concepts be implemented directly in Next.js or Tailwind afterward?",
        answer:
          "Yes. Projects can be scoped either as clean UI layout deliverables or carried directly into responsive React/Next.js frontend components.",
      },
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

export function getServiceBySlug(slug: string): ServiceCategoryItem | undefined {
  return serviceCategories.find((item) => item.slug === slug);
}
