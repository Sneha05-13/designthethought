/**
 * Learn Data Hub for Design The Thought
 * Practical learning library covering Computer Science, Software Engineering, AI, and Digital Skills.
 */

export * from "./learn";

export interface LearnTopic {
  title: string;
  slug: string;
  description: string;
  level: "Beginner" | "Intermediate" | "All Levels";
  estimatedTime: string;
}

export interface LearnCategory {
  slug: "web-development" | "tech-careers" | "build-projects" | "digital-skills" | "online-earning";
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  kicker: string;
  accentColor: string;
  topics: LearnTopic[];
  keyTopics: string[];
}

export interface LearnPathStep {
  step: string;
  title: string;
  description: string;
  recommendedGuides: string[];
}

export interface LearnPath {
  slug: string;
  title: string;
  kicker: string;
  tagline: string;
  targetAudience: string;
  duration: string;
  steps: LearnPathStep[];
}

export interface LearnGuideSection {
  heading: string;
  id: string;
  content: string[];
  codeSnippet?: {
    language: string;
    code: string;
    caption?: string;
  };
  tips?: string[];
  checklist?: string[];
}

export interface LearnGuide {
  slug: string;
  categorySlug: "web-development" | "tech-careers" | "build-projects" | "digital-skills" | "online-earning";
  title: string;
  subtitle: string;
  excerpt: string;
  level: "Beginner" | "Intermediate" | "All Levels";
  readTime: string;
  publishedDate: string;
  featured?: boolean;
  relatedArticleSlug?: string; // links to existing /articles/[slug] if applicable
  externalOrProductUrl?: string; // links to /store or /ai-hub if applicable
  tags: string[];
  whatYouWillLearn: string[];
  prerequisites?: string[];
  sections: LearnGuideSection[];
}

export const learnCategories: LearnCategory[] = [
  {
    slug: "web-development",
    title: "Web Development",
    shortTitle: "Web Dev",
    kicker: "Architecture & Code",
    accentColor: "border-l-blue-600 dark:border-l-blue-400",
    subtitle: "From your first HTML tag to production full-stack React and Next.js applications.",
    description: "Learn modern frontend and backend development with hands-on, practical tutorials. Understand how the web works, build responsive user interfaces, and deploy scalable web apps.",
    keyTopics: [
      "HTML & CSS",
      "JavaScript (ES6+)",
      "React",
      "Next.js",
      "Node.js & Backend Basics",
      "Full-Stack Development",
      "Beginner Project Tutorials",
    ],
    topics: [
      {
        title: "HTML & CSS Fundamentals",
        slug: "html-css-fundamentals",
        description: "Semantic markup, modern layout techniques with Flexbox and CSS Grid, and responsive mobile-first styling.",
        level: "Beginner",
        estimatedTime: "2-3 weeks",
      },
      {
        title: "JavaScript (Modern ES6+)",
        slug: "modern-javascript-basics",
        description: "Variables, functions, DOM manipulation, asynchronous programming with Promises, and Fetch API.",
        level: "Beginner",
        estimatedTime: "3-4 weeks",
      },
      {
        title: "React Component Architecture",
        slug: "react-architecture",
        description: "JSX, props, state management with Hooks (useState, useEffect), and building reusable UI components.",
        level: "Intermediate",
        estimatedTime: "3-4 weeks",
      },
      {
        title: "Next.js App Router & Full-Stack",
        slug: "nextjs-fullstack-basics",
        description: "Server Components, dynamic routing, static site generation (SSG), server actions, and API endpoints.",
        level: "Intermediate",
        estimatedTime: "2-3 weeks",
      },
      {
        title: "Node.js & Backend Foundations",
        slug: "nodejs-backend-basics",
        description: "Building HTTP servers, handling JSON payloads, database connections, and RESTful API architecture.",
        level: "Intermediate",
        estimatedTime: "2-3 weeks",
      },
      {
        title: "Beginner Project Tutorials",
        slug: "beginner-web-projects",
        description: "Step-by-step code walkthroughs building real, deployable projects from a blank directory.",
        level: "Beginner",
        estimatedTime: "Hands-on",
      },
    ],
  },
  {
    slug: "tech-careers",
    title: "Tech Careers",
    shortTitle: "Careers",
    kicker: "Roadmaps & Industry",
    accentColor: "border-l-emerald-600 dark:border-l-emerald-400",
    subtitle: "Navigating roles, building standout portfolios, and breaking into remote engineering.",
    description: "Actionable guidance for aspiring engineers and self-taught developers. Learn how to structure your resume, master Git and GitHub, ace technical interviews, and land remote roles.",
    keyTopics: [
      "How to Become a Web Developer",
      "Frontend vs Backend vs Full-Stack",
      "Resume & Portfolio Building",
      "GitHub for Beginners",
      "Internship Preparation",
      "Interview Preparation",
      "Remote Jobs & Career Guidance",
    ],
    topics: [
      {
        title: "How to Become a Web Developer",
        slug: "how-to-become-a-developer",
        description: "A disciplined, self-taught roadmap from zero programming experience to job-ready software engineer.",
        level: "Beginner",
        estimatedTime: "6-9 months roadmap",
      },
      {
        title: "Frontend vs Backend vs Full-Stack",
        slug: "frontend-vs-backend-vs-fullstack",
        description: "A clear breakdown of engineering career paths, daily responsibilities, toolchains, and salary expectations.",
        level: "Beginner",
        estimatedTime: "1 hour read",
      },
      {
        title: "Resume & Portfolio Engineering",
        slug: "developer-resume-portfolio",
        description: "How to design a developer portfolio that proves real execution, plus resume formatting that passes technical screens.",
        level: "All Levels",
        estimatedTime: "Practical guide",
      },
      {
        title: "Git & GitHub for Beginners",
        slug: "git-github-beginners",
        description: "Version control fundamentals: git init, commits, branches, pull requests, and building an active GitHub profile.",
        level: "Beginner",
        estimatedTime: "1 week practice",
      },
      {
        title: "Technical Interview & Internship Prep",
        slug: "interview-internship-preparation",
        description: "How to prepare for coding challenges, behavioral questions, take-home assignments, and engineering internships.",
        level: "Intermediate",
        estimatedTime: "4 weeks prep",
      },
      {
        title: "Remote Jobs & Global Career Guidance",
        slug: "remote-jobs-career-guide",
        description: "Finding verified remote engineering opportunities, asynchronous work etiquette, and timezone management.",
        level: "All Levels",
        estimatedTime: "Ongoing practice",
      },
    ],
  },
  {
    slug: "build-projects",
    title: "Build Projects",
    shortTitle: "Projects",
    kicker: "Hands-on Tutorials",
    accentColor: "border-l-amber-600 dark:border-l-amber-400",
    subtitle: "Turn theoretical knowledge into real, shipped software for your portfolio.",
    description: "The fastest way to learn is by building real projects. Explore curated project briefs with specifications, architecture diagrams, and complete implementation guides.",
    keyTopics: [
      "Beginner-Friendly Project Ideas",
      "Step-by-Step Project Guides",
      "Portfolio Projects",
      "Practical Development Tutorials",
      "AI-Powered Project Workflows",
    ],
    topics: [
      {
        title: "Beginner-Friendly Project Ideas",
        slug: "beginner-friendly-project-ideas",
        description: "10 project concepts graded by difficulty, complete with recommended tech stacks and feature checklists.",
        level: "Beginner",
        estimatedTime: "Resource list",
      },
      {
        title: "Personal Developer Portfolio",
        slug: "build-developer-portfolio",
        description: "Step-by-step tutorial building a high-speed, accessible developer portfolio using Next.js and Tailwind CSS.",
        level: "Beginner",
        estimatedTime: "1-2 days",
      },
      {
        title: "Markdown Documentation Engine",
        slug: "build-markdown-knowledge-base",
        description: "Build a static documentation site or personal digital garden with syntax highlighting and full-text search.",
        level: "Intermediate",
        estimatedTime: "3-4 days",
      },
      {
        title: "Building Practical AI Workflows",
        slug: "building-ai-workflows",
        description: "How to integrate LLM APIs, prompt chains, and automated agent pipelines into web applications.",
        level: "Intermediate",
        estimatedTime: "2-3 days",
      },
    ],
  },
  {
    slug: "digital-skills",
    title: "Digital Skills",
    shortTitle: "Skills",
    kicker: "Leverage & Tools",
    accentColor: "border-l-purple-600 dark:border-l-purple-400",
    subtitle: "Modern visual creation, no-code automation, AI workflows, and personal branding.",
    description: "Equip yourself with high-leverage modern digital capabilities. Master Canva, WordPress, no-code database workflows, AI productivity tools, and personal branding systems.",
    keyTopics: [
      "WordPress & CMS",
      "Canva & Visual Design",
      "AI Productivity Tools",
      "No-Code Tools",
      "Personal Branding & Design Tokens",
    ],
    topics: [
      {
        title: "WordPress & Modern Publishing",
        slug: "wordpress-publishing-guide",
        description: "Setting up fast, secure content platforms with Gutenberg blocks, clean themes, and SEO best practices.",
        level: "Beginner",
        estimatedTime: "1 week",
      },
      {
        title: "Canva & Visual Design Systems",
        slug: "canva-visual-design",
        description: "Creating professional editorial assets, social graphics, and marketing materials with intentional typography and color.",
        level: "Beginner",
        estimatedTime: "3-5 days",
      },
      {
        title: "AI Productivity & Prompt Engineering",
        slug: "ai-productivity-tools",
        description: "Leveraging Claude, ChatGPT, Cursor, and Gemini to automate repetitive tasks and accelerate learning.",
        level: "All Levels",
        estimatedTime: "Ongoing practice",
      },
      {
        title: "No-Code Workflows & Automation",
        slug: "no-code-automation-tools",
        description: "Connecting forms, databases, and notifications using Notion, Zapier, Airtable, and webhook triggers.",
        level: "Beginner",
        estimatedTime: "1-2 weeks",
      },
      {
        title: "Personal Branding & Digital Presence",
        slug: "personal-branding-systems",
        description: "Crafting a distinctive online presence with consistent design tokens, editorial writing, and social proof.",
        level: "All Levels",
        estimatedTime: "Continuous",
      },
    ],
  },
  {
    slug: "online-earning",
    title: "Online Earning",
    shortTitle: "Earning",
    kicker: "Monetization & Business",
    accentColor: "border-l-emerald-600 dark:border-l-emerald-400",
    subtitle: "Freelancing fundamentals, digital product packaging, and building sustainable online income.",
    description: "Practical blueprints for monetizing technical and digital skills. Understand client acquisition, productizing your knowledge into digital templates, and running lean online services.",
    keyTopics: [
      "Freelancing for Beginners",
      "Selling Digital Products",
      "Remote Work Opportunities",
      "Building Online Income Streams",
      "Digital Business Fundamentals",
    ],
    topics: [
      {
        title: "Freelancing for Beginners",
        slug: "freelancing-for-beginners",
        description: "How to define your service offer, price your work, find your first paying clients, and handle contracts.",
        level: "Beginner",
        estimatedTime: "Practical guide",
      },
      {
        title: "Selling Digital Products",
        slug: "selling-digital-products",
        description: "From idea to storefront: packaging Notion workspaces, design templates, and prompt bundles for sale.",
        level: "All Levels",
        estimatedTime: "2-3 weeks launch",
      },
      {
        title: "Remote Work & Global Contracts",
        slug: "remote-work-opportunities",
        description: "Navigating international freelance platforms, direct outreach, invoices, and payment processing.",
        level: "All Levels",
        estimatedTime: "Resource guide",
      },
      {
        title: "Digital Business Fundamentals",
        slug: "digital-business-fundamentals",
        description: "Unit economics, CAC, LTV, margins, and why sustainable cash flow matters more than vanity metrics.",
        level: "Intermediate",
        estimatedTime: "Essential foundation",
      },
    ],
  },
];

export const beginnerLearningPaths: LearnPath[] = [
  {
    slug: "frontend-developer-path",
    title: "The Modern Web Developer Path",
    kicker: "Path 01 • Engineering",
    tagline: "A structured, beginner-first progression to master modern frontend engineering with HTML, CSS, JavaScript, React, and Next.js.",
    targetAudience: "Complete beginners or career switchers wanting to build professional web applications.",
    duration: "4 - 6 Months (at 10-15 hrs/week)",
    steps: [
      {
        step: "Phase 01",
        title: "Web Foundations (HTML5 & Modern CSS)",
        description: "Master semantic markup, accessibility, Flexbox, and CSS Grid layout algorithms without relying on heavy frameworks.",
        recommendedGuides: ["html-css-modern-guide", "semantic-html-accessibility"],
      },
      {
        step: "Phase 02",
        title: "JavaScript Programming & DOM Control",
        description: "Understand variables, data structures, event loops, DOM manipulation, and asynchronous programming with Promises and Fetch.",
        recommendedGuides: ["javascript-fundamentals-guide", "async-javascript-apis"],
      },
      {
        step: "Phase 03",
        title: "Version Control & GitHub Collaboration",
        description: "Install Git, learn core CLI commands (init, branch, commit, rebase), and publish your code repositories on GitHub.",
        recommendedGuides: ["git-github-beginners-handbook"],
      },
      {
        step: "Phase 04",
        title: "React & Next.js Full-Stack Architecture",
        description: "Learn component state, props, Server Components, dynamic routing, and building full-stack web applications.",
        recommendedGuides: ["react-nextjs-beginner-guide", "build-developer-portfolio-tutorial"],
      },
    ],
  },
  {
    slug: "digital-creator-solopreneur-path",
    title: "The Digital Creator & Solopreneur Path",
    kicker: "Path 02 • Digital Business",
    tagline: "Turn design skills, software workflows, and digital knowledge into packaging high-converting digital products and services.",
    targetAudience: "Freelancers, creators, and builders wanting to generate sustainable online income.",
    duration: "2 - 3 Months",
    steps: [
      {
        step: "Phase 01",
        title: "Visual Design & Personal Branding Foundation",
        description: "Establish a distinct typographic identity, master Canva Pro workflows, and design clean editorial assets.",
        recommendedGuides: ["canva-visual-design-guide", "personal-branding-design-tokens"],
      },
      {
        step: "Phase 02",
        title: "AI-Powered Productivity & Automation",
        description: "Use LLMs and code assistants to speed up research, drafting, coding snippets, and operational admin.",
        recommendedGuides: ["ai-prompt-engineering-creators", "no-code-automation-workflows"],
      },
      {
        step: "Phase 03",
        title: "Packaging & Selling Your First Digital Product",
        description: "Select a high-intent niche, build a production-grade template (Notion, Figma, Prompts), and price it for profit.",
        recommendedGuides: ["selling-digital-products-blueprint", "unit-economics-digital-products"],
      },
    ],
  },
];

export const learnGuides: LearnGuide[] = [
  // WEB DEVELOPMENT
  {
    slug: "html-css-modern-guide",
    categorySlug: "web-development",
    title: "Modern HTML & CSS: The Practical Foundation for Web Developers",
    subtitle: "A modern, zero-fluff introduction to semantic HTML5, Flexbox, CSS Grid, and responsive layout architecture.",
    excerpt: "Learn how the browser interprets code, why semantic tags improve SEO and accessibility, and how to build responsive layouts that look clean on every screen.",
    level: "Beginner",
    readTime: "12 min read",
    publishedDate: "November 2026",
    featured: true,
    tags: ["HTML5", "CSS3", "Flexbox", "CSS Grid", "Responsive Design"],
    whatYouWillLearn: [
      "The anatomy of an HTML5 document and why semantic tags matter for search engines",
      "The CSS Box Model: margin, border, padding, and content",
      "Flexbox layout algorithm for 1D navigation bars and card alignments",
      "CSS Grid layout algorithm for robust 2D magazine and dashboard spreads",
      "Mobile-first responsive design principles with media queries",
    ],
    prerequisites: ["A code editor (VS Code, Cursor, or similar)", "A web browser (Chrome, Safari, Firefox)"],
    sections: [
      {
        heading: "1. The Semantic Web: Why Clean HTML Matters",
        id: "semantic-web",
        content: [
          "HTML provides the foundational structure of every website. Rather than wrapping every element in generic <div> tags, modern web engineering relies on semantic elements like <header>, <nav>, <main>, <article>, <section>, and <footer>.",
          "Semantic markup conveys meaning to both the web browser and assistive screen readers. Crucially for search engine optimization (SEO), search crawlers parse semantic landmarks to identify the primary content of your page."
        ],
        codeSnippet: {
          language: "html",
          code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Minimal Semantic Page</title>
</head>
<body>
  <header>
    <nav aria-label="Main Navigation">
      <a href="/">Home</a>
      <a href="/learn">Learn</a>
    </nav>
  </header>
  <main>
    <article>
      <h1>Understanding Semantic HTML</h1>
      <p>Semantic tags structure document meaning.</p>
    </article>
  </main>
  <footer>
    <p>&copy; 2026 Design The Thought</p>
  </footer>
</body>
</html>`,
          caption: "A clean, valid semantic HTML5 document skeleton."
        },
        tips: [
          "Always include a single <h1> per page for optimal document hierarchy and SEO.",
          "Ensure every <img> tag has a descriptive alt attribute for screen readers and search engines.",
        ],
      },
      {
        heading: "2. The Box Model: Margin, Border, Padding & Content",
        id: "box-model",
        content: [
          "Every element rendered in a web browser is treated as a rectangular box. The CSS Box Model dictates how the sizing of this box is computed.",
          "By default, traditional CSS sizing can lead to frustrating calculation errors. Always enforce `box-sizing: border-box` across all elements so padding and border are included within your defined width and height."
        ],
        codeSnippet: {
          language: "css",
          code: `*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.editorial-card {
  width: 100%;
  max-width: 480px;
  padding: 24px;
  border: 1px solid #E5E7EB;
  background-color: #FFFFFF;
}`,
          caption: "The universal box-sizing reset applied in modern web projects."
        },
      },
      {
        heading: "3. Flexbox vs. CSS Grid: When to Use Which",
        id: "flexbox-vs-grid",
        content: [
          "A frequent question among beginners is whether to use Flexbox or CSS Grid. The simple rule is dimensional: Flexbox is designed for one-dimensional layouts (a row of buttons or a column of links), while CSS Grid is engineered for two-dimensional layouts (rows and columns simultaneously).",
          "For example, a site navigation bar with logo on the left and links on the right is a classic Flexbox layout (`display: flex; justify-content: space-between`). A multi-column magazine grid with responsive card placement is ideal for CSS Grid (`display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));`)."
        ],
      },
    ],
  },
  {
    slug: "javascript-fundamentals-guide",
    categorySlug: "web-development",
    title: "JavaScript for Modern Builders: Core Concepts Explained",
    subtitle: "Variables, arrow functions, DOM manipulation, Promises, and the asynchronous event loop without confusing jargon.",
    excerpt: "JavaScript turns static HTML into dynamic, interactive web applications. Master modern ES6+ syntax and understand how browser APIs execute code.",
    level: "Beginner",
    readTime: "14 min read",
    publishedDate: "November 2026",
    featured: true,
    tags: ["JavaScript", "ES6", "Async/Await", "DOM", "Fetch API"],
    whatYouWillLearn: [
      "The difference between const, let, and var, and why immutability matters",
      "Arrow functions and lexical this binding",
      "Modern array methods: map, filter, and reduce",
      "Asynchronous JavaScript: Promises, async/await, and Fetch API",
      "Interacting with DOM elements and handling user events",
    ],
    sections: [
      {
        heading: "1. Variables & Scope in Modern ES6+",
        id: "variables-scope",
        content: [
          "In modern JavaScript, forget about `var`. It has function scope and hoisting quirks that introduce subtle bugs. Instead, always use `const` by default for values that won't be reassigned, and `let` only when you explicitly need a variable whose value will mutate.",
          "Using `const` makes your code self-documenting: other developers (and your future self) immediately know that the reference remains constant."
        ],
        codeSnippet: {
          language: "javascript",
          code: `// Declare constants by default
const siteTitle = "Design The Thought";
const categories = ["Web Dev", "Careers", "Projects"];

// Let only for mutable counters or state
let currentStep = 1;
currentStep += 1;

// Array transformations with map and filter
const formattedCategories = categories.map(cat => cat.toUpperCase());
console.log(formattedCategories); // ["WEB DEV", "CAREERS", "PROJECTS"]`,
          caption: "Modern JavaScript variable declarations and functional array methods."
        },
      },
      {
        heading: "2. Asynchronous JavaScript: Async / Await and Fetch API",
        id: "async-await",
        content: [
          "JavaScript runs one command at a time (we call this single-threaded). If a slow network request forced the whole browser tab to freeze while waiting for a reply, clicking buttons or scrolling would lock up completely.",
          "To stay responsive, the browser handles waiting in the background using an asynchronous event loop. Writing `async` and `await` with the native `fetch()` function lets your code pause calmly for data while the rest of the screen stays smooth and responsive."
        ],
        codeSnippet: {
          language: "javascript",
          code: `async function fetchProductData(endpoint) {
  try {
    const response = await fetch(endpoint);
    if (!response.ok) {
      throw new Error(\`Network error: \${response.status}\`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Failed to load products:", error.message);
    return null;
  }
}`,
          caption: "Clean, error-handled async/await data retrieval."
        },
      },
    ],
  },
  {
    slug: "react-nextjs-beginner-guide",
    categorySlug: "web-development",
    title: "Getting Started with React & Next.js: The Modern Stack",
    subtitle: "Why Next.js has become the industry standard for production React applications, and how to build your first App Router project.",
    excerpt: "Understand components, props, state, Server Components, and file-based routing. See how modern full-stack web development works in practice.",
    level: "Intermediate",
    readTime: "15 min read",
    publishedDate: "November 2026",
    featured: true,
    tags: ["React", "Next.js", "Server Components", "App Router", "Full-Stack"],
    whatYouWillLearn: [
      "The mental model of component-driven architecture",
      "React hooks: useState and useEffect",
      "How Next.js App Router renders pages statically and dynamically",
      "Server Components vs Client Components (`'use client'`)",
      "Deploying your first Next.js project to production",
    ],
    sections: [
      {
        heading: "1. The Component-Driven Mental Model",
        id: "component-model",
        content: [
          "Before React existed, updating a busy webpage often meant writing huge HTML files and manually reaching into individual boxes with jQuery or plain JavaScript whenever anything changed. Once an app grew beyond a few screens, keeping data and visuals in sync broke constantly.",
          "React simplified frontend work by turning interfaces into small, reusable building blocks called components (such as `<Navbar />`, `<Card />`, or `<Button />`). Whenever your underlying data updates, React automatically refreshes only the specific pieces on screen that changed."
        ],
      },
      {
        heading: "2. Next.js App Router: Static & Server Rendering",
        id: "nextjs-app-router",
        content: [
          "Next.js extends React by providing an opinionated, production-grade framework. With Next.js 14+ and the App Router, components run on the server by default (Server Components).",
          "Server Components generate lightweight HTML on the server, significantly speeding up initial page loads and improving SEO since search engine crawlers receive fully rendered markup without executing heavy client-side JavaScript bundles."
        ],
        codeSnippet: {
          language: "tsx",
          code: `// src/app/learn/page.tsx (Server Component by default)
import React from "react";
import { learnCategories } from "@/data/learnData";

export default function LearnPage() {
  return (
    <main className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="font-serif text-4xl font-bold mb-6">
        Practical Learning Library
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {learnCategories.map((cat) => (
          <div key={cat.slug} className="p-6 border border-neutral-200">
            <h2 className="font-serif text-xl font-bold">{cat.title}</h2>
            <p className="text-sm text-neutral-600 mt-2">{cat.subtitle}</p>
          </div>
        ))}
      </div>
    </main>
  );
}`,
          caption: "A clean Next.js Server Component rendering structured data without client hydration overhead."
        },
      },
    ],
  },

  // TECH CAREERS
  {
    slug: "how-to-become-a-developer",
    categorySlug: "tech-careers",
    title: "How to Become a Web Developer in 2026: The Disciplined Roadmap",
    subtitle: "A realistic, step-by-step roadmap for self-taught builders and career switchers without spending $15,000 on coding bootcamps.",
    excerpt: "Cut through the noise of conflicting advice. Learn the exact sequence of technical skills, project milestones, and job search strategies to break into software engineering.",
    level: "Beginner",
    readTime: "16 min read",
    publishedDate: "November 2026",
    featured: true,
    tags: ["Career Roadmap", "Web Developer", "Self-Taught", "Job Search", "Portfolio"],
    whatYouWillLearn: [
      "The realistic timeline: what 6 to 9 months of focused effort looks like",
      "The non-negotiable core curriculum: HTML, CSS, JavaScript, Git, React, and SQL/APIs",
      "Why tutorial purgatory happens and how to break free by building real software",
      "How to build a portfolio of 3 substantial projects rather than 10 generic clones",
      "How to approach applications, network effectively, and stand out in hiring screens",
    ],
    sections: [
      {
        heading: "1. Escaping Tutorial Purgatory",
        id: "tutorial-purgatory",
        content: [
          "The biggest trap aspiring developers fall into is tutorial purgatory—the state where you follow video tutorials step-by-step, feel productive, but find yourself unable to write a single line of code when staring at a blank editor.",
          "To learn programming, you must struggle through error messages, read documentation, and debug issues yourself. Follow the 20/80 rule: spend 20% of your study time watching or reading explanations, and 80% actively writing code and building projects."
        ],
        tips: [
          "Never copy and paste code blindly from a tutorial or LLM. Type it out by hand and explain each line in plain English.",
          "When an error appears in the browser console, don't panic—it's a descriptive breadcrumb telling you exactly which line failed.",
        ],
      },
      {
        heading: "2. The Three-Project Portfolio Standard",
        id: "three-project-standard",
        content: [
          "Hiring managers and engineering leads do not care about generic to-do apps, weather apps, or Netflix clones built following YouTube tutorials. Those projects prove you know how to copy code, not how to engineer solutions.",
          "Instead, your portfolio should feature 2 to 3 substantial, original projects that solve real problems. Examples include a custom markdown knowledge base, a niche community directory with live filtering, or a dashboard integrating third-party APIs."
        ],
      },
    ],
  },
  {
    slug: "frontend-vs-backend-vs-fullstack",
    categorySlug: "tech-careers",
    title: "Frontend vs Backend vs Full-Stack: Choosing Your Engineering Path",
    subtitle: "A comprehensive breakdown of engineering roles, daily tasks, required toolchains, and market demand.",
    excerpt: "Understand the differences between user interface craft, distributed server systems, and full-stack ownership to choose the career path that matches your strengths.",
    level: "Beginner",
    readTime: "11 min read",
    publishedDate: "November 2026",
    featured: false,
    tags: ["Frontend", "Backend", "Full-Stack", "Career Choice", "Salaries"],
    whatYouWillLearn: [
      "What a frontend engineer actually does on a day-to-day basis",
      "The backend domain: databases, caching, auth, and API contracts",
      "The truth about the 'full-stack' title in modern startups",
      "Which path offers the smoothest entry point for self-taught beginners",
    ],
    sections: [
      {
        heading: "1. The Frontend Specialization",
        id: "frontend-role",
        content: [
          "Frontend engineers own everything the user sees, touches, and experiences in the browser or mobile client. This involves deep mastery of HTML, modern CSS, JavaScript/TypeScript, UI component libraries, client state management, accessibility (a11y), and performance optimization.",
          "If you have a strong visual eye, care deeply about design polish and micro-interactions, and enjoy immediate visual feedback for your code, frontend is a natural fit."
        ],
      },
      {
        heading: "2. The Backend Specialization",
        id: "backend-role",
        content: [
          "Backend engineers build and maintain the server-side logic, database architectures, background workers, and APIs that power applications. They focus on data integrity, query optimization, authentication protocols (OAuth, JWT), security, and scalability.",
          "If you love logic puzzles, data modeling, algorithm efficiency, and system architecture rather than visual aesthetics, backend engineering will feel more rewarding."
        ],
      },
    ],
  },
  {
    slug: "developer-resume-portfolio",
    categorySlug: "tech-careers",
    title: "Building an Engineering Portfolio That Actually Gets You Hired",
    subtitle: "How to present your work with clean editorial typography, architecture summaries, and live demos that impress technical leads.",
    excerpt: "Technical recruiters spend fewer than 30 seconds skimming your portfolio. Learn how to structure project case studies that immediately prove competence.",
    level: "All Levels",
    readTime: "13 min read",
    publishedDate: "November 2026",
    featured: true,
    tags: ["Portfolio", "Resume", "Tech Jobs", "Interviews", "Hiring"],
    whatYouWillLearn: [
      "The 4 essential sections every developer portfolio must have",
      "How to write technical project case studies: Problem, Stack, Architectural Decisions, and Live Demo",
      "Why clean, minimal design outperforms flashy 3D canvas animations for engineering roles",
      "Resume formatting rules that pass Applicant Tracking Systems (ATS)",
    ],
    sections: [
      {
        heading: "1. What Engineering Managers Look For",
        id: "manager-criteria",
        content: [
          "When an engineering manager opens your portfolio, they are asking three questions: Can this person write readable code? Do they understand why they chose specific tools? And can I put them in front of a real codebase without constant hand-holding?",
          "Cluttered sites with slow loading animations, broken mobile layouts, or missing GitHub repository links immediately disqualify candidates. High speed, semantic typography, and direct links to clean source code signal professionalism."
        ],
      },
    ],
  },

  // BUILD PROJECTS
  {
    slug: "beginner-friendly-project-ideas",
    categorySlug: "build-projects",
    title: "10 Beginner-Friendly Project Ideas (With Architecture Specs)",
    subtitle: "Move beyond generic to-do apps. Build impressive, portfolio-worthy applications with clear problem statements and tech stacks.",
    excerpt: "A curated list of 10 practical software projects designed to stretch your skills, teach real API integrations, and look fantastic on your resume.",
    level: "Beginner",
    readTime: "14 min read",
    publishedDate: "November 2026",
    featured: true,
    tags: ["Project Ideas", "Portfolio", "Next.js", "React", "APIs", "Beginner"],
    whatYouWillLearn: [
      "10 original project concepts spanning frontend, backend, and full-stack domains",
      "The recommended tech stack for each project",
      "Core feature checklists and optional stretch goals",
      "How to host and deploy each project for free on Vercel or Netlify",
    ],
    sections: [
      {
        heading: "1. Curated Engineering Project Briefs",
        id: "project-briefs",
        content: [
          "Project 01: Markdown Editorial Blog & Knowledge Base — Build a static publishing site that reads local Markdown files, parses frontmatter metadata, highlights code blocks, and offers dark mode toggling.",
          "Project 02: Developer Tooling Directory — Build a searchable, filterable directory of open-source CLI tools or developer APIs with category tags, bookmarks, and fast client-side query search.",
          "Project 03: Unit Economics Calculator — A financial modeling tool for micro-SaaS founders that computes CAC, LTV, payback period, and monthly burn with interactive chart visualizations.",
        ],
      },
    ],
  },
  {
    slug: "build-developer-portfolio-tutorial",
    categorySlug: "build-projects",
    title: "Building a Minimalist Developer Portfolio with Next.js & Tailwind CSS",
    subtitle: "A step-by-step code tutorial building a fast, responsive, and editorial portfolio from scratch.",
    excerpt: "Follow along to build your personal web presence with Next.js App Router, Tailwind CSS, dark mode support, and clean typography.",
    level: "Beginner",
    readTime: "18 min read",
    publishedDate: "November 2026",
    featured: true,
    tags: ["Tutorial", "Next.js", "Tailwind CSS", "Portfolio", "Frontend"],
    whatYouWillLearn: [
      "Setting up a clean Next.js project with Tailwind CSS",
      "Configuring editorial typography with serif headings and monospace labels",
      "Implementing dark/light theme switching with Tailwind classes",
      "Building responsive project showcase grids with live link badges",
      "Deploying to Vercel with automated CI/CD and custom domain setup",
    ],
    sections: [
      {
        heading: "1. Project Setup and Configuration",
        id: "portfolio-setup",
        content: [
          "Start by initializing a clean Next.js project using create-next-app. Select TypeScript, Tailwind CSS, ESLint, and the App Router.",
          "Once created, establish a clean design token system in your CSS file using neutral grays, warm off-white backgrounds, and an editorial typography pairing."
        ],
        codeSnippet: {
          language: "bash",
          code: `npx create-next-app@latest my-portfolio --typescript --tailwind --eslint --app
cd my-portfolio
npm run dev`,
          caption: "Terminal command initializing modern Next.js project."
        },
      },
    ],
  },

  // DIGITAL SKILLS
  {
    slug: "canva-visual-design-guide",
    categorySlug: "digital-skills",
    title: "Canva & Visual Design: Creating Publication-Grade Assets",
    subtitle: "How to use Canva with intentional typography, restrained color palettes, and structured grid alignment without generic AI templates.",
    excerpt: "Learn how professional designers approach Canva: custom font pairing, whitespace control, and visual hierarchies that look bespoke.",
    level: "Beginner",
    readTime: "10 min read",
    publishedDate: "November 2026",
    featured: true,
    relatedArticleSlug: "canva-magic-studio-review",
    tags: ["Canva", "Visual Design", "Typography", "Branding", "Creators"],
    whatYouWillLearn: [
      "The golden rules of typography hierarchy: headline, deck, body, and caption",
      "Why 2 colors and 2 fonts are almost always better than 5",
      "Leveraging Canva's grid rulers, guides, and snap-to-edge alignment",
      "Exporting high-resolution assets for print, web, and social media",
    ],
    sections: [
      {
        heading: "1. The Minimalist Approach to Canva",
        id: "minimalist-canva",
        content: [
          "Most Canva templates look generic because they attempt to use too many design ideas at once: excessive gradient blobs, multiple competing decorative fonts, and clutter.",
          "Professional editorial design is defined by restraint. By sticking to a strict two-typeface hierarchy (such as an elegant serif for titles paired with a clean geometric sans for body copy) and generous negative space, your graphics instantly stand out as premium."
        ],
      },
    ],
  },
  {
    slug: "personal-branding-design-tokens",
    categorySlug: "digital-skills",
    title: "Personal Branding Systems: Design Tokens for Digital Creators",
    subtitle: "Treat your personal brand like a design system: color codes, typography scales, voice standards, and repeatable visual templates.",
    excerpt: "Create a memorable online identity by defining design tokens for your avatars, social banners, newsletter headers, and slide decks.",
    level: "All Levels",
    readTime: "11 min read",
    publishedDate: "November 2026",
    featured: false,
    relatedArticleSlug: "personal-branding-ui-design-systems",
    tags: ["Personal Branding", "Design Tokens", "Consistency", "Creators", "Identity"],
    whatYouWillLearn: [
      "How to define a 3-tier color palette (Canvas, Ink, and Accent)",
      "Standardizing your typography scale for cross-platform distribution",
      "Creating reusable asset templates in Figma or Canva",
      "Maintaining brand consistency across GitHub, X, LinkedIn, and personal websites",
    ],
    sections: [
      {
        heading: "1. Systematizing Your Visual Presence",
        id: "systematizing-presence",
        content: [
          "A personal brand is not a fancy logo. It is simply the impression people get whenever they read your articles, try your projects, or check your online profiles.",
          "Treating your visual style like a simple checklist of repeatable rules (called **design tokens**) saves you from redesigning from scratch every time. Pick one font pairing, two main colors, and consistent spacing—then reuse them across slides, social headers, and your website."
        ],
      },
    ],
  },

  // ONLINE EARNING
  {
    slug: "freelancing-for-beginners",
    categorySlug: "online-earning",
    title: "Freelancing for Beginners: Landing Your First Tech & Design Clients",
    subtitle: "A practical guide to defining a concrete service offer, pricing with confidence, and finding paying clients through direct outreach.",
    excerpt: "Learn how to bypass crowded freelance platforms, craft cold emails that get responses, draft simple service agreements, and build recurring client retainers.",
    level: "Beginner",
    readTime: "15 min read",
    publishedDate: "November 2026",
    featured: true,
    tags: ["Freelancing", "Clients", "Pricing", "Outreach", "Online Business"],
    whatYouWillLearn: [
      "Why 'I build websites' fails, and how to position a specific high-value offer instead",
      "Hourly vs fixed-price vs value-based pricing models",
      "Where to find initial clients without competing in a race to the bottom on gig marketplaces",
      "Essential contract clauses: scope of work, revision limits, and payment milestones",
      "How to convert one-off projects into monthly maintenance retainers",
    ],
    sections: [
      {
        heading: "1. Niche Down: The Offer Formula",
        id: "offer-formula",
        content: [
          "The biggest mistake new freelancers make is attempting to be everything to everyone. When you market yourself as a 'general web developer and graphic designer', prospects view you as a commodity.",
          "Instead, define an offer with a clear target client and a measurable business outcome. For example: 'I build fast, SEO-optimized landing pages for boutique consulting firms to increase client inquiries.' Specialization immediately commands higher rates and makes client acquisition easier."
        ],
      },
      {
        heading: "2. The Payment Milestone Framework",
        id: "payment-milestones",
        content: [
          "Never start work without an upfront deposit. A standard industry breakdown for small to medium projects is 50% upfront before any work commences, and 50% upon final review prior to code or domain deployment.",
          "This structure protects your cash flow, confirms the client has skin in the game, and eliminates the risk of working weeks without compensation."
        ],
      },
    ],
  },
  {
    slug: "selling-digital-products-blueprint",
    categorySlug: "online-earning",
    title: "Selling Digital Products: Packaging Notion Templates, Planners & Kits",
    subtitle: "From idea validation to pricing and storefront setup: how to turn digital workflows into scalable digital assets.",
    excerpt: "Learn how to package your internal systems, templates, and frameworks into digital products that sell without subscription fatigue.",
    level: "All Levels",
    readTime: "14 min read",
    publishedDate: "November 2026",
    featured: true,
    externalOrProductUrl: "/store",
    tags: ["Digital Products", "Notion Templates", "Storefront", "Passive Income", "Monetization"],
    whatYouWillLearn: [
      "The anatomy of high-value digital products: operating systems, creator kits, and prompt architectures",
      "How to validate demand before investing weeks into building",
      "Pricing digital products for perceived value ($29 - $99 vs $5)",
      "Building a minimalist digital storefront with instant file delivery",
      "Licensing models: single-user personal vs commercial client rights",
    ],
    sections: [
      {
        heading: "1. What Makes Digital Products Sell",
        id: "digital-product-value",
        content: [
          "People do not buy digital templates because a file has fifty pages. They buy them to save hours of trial and error and walk away with a clear, working setup right away.",
          "Focus on clarity and fast setup. When someone opens your Notion board or starter template, they should understand how to use it within the first five minutes."
        ],
      },
    ],
  },
];

export function getCategoryBySlug(slug: string): LearnCategory | undefined {
  return learnCategories.find((c) => c.slug === slug);
}

export function getGuidesByCategory(categorySlug: string): LearnGuide[] {
  return learnGuides.filter((g) => g.categorySlug === categorySlug);
}

export function getFeaturedGuides(): LearnGuide[] {
  return learnGuides.filter((g) => g.featured);
}

export function getGuideBySlug(slug: string): LearnGuide | undefined {
  return learnGuides.find((g) => g.slug === slug);
}

export function getPathBySlug(slug: string): LearnPath | undefined {
  return beginnerLearningPaths.find((p) => p.slug === slug);
}
