import { editorialArticles } from "./editorialArticles";
import { aiTools } from "./aiTools";
import { aiBasics } from "./aiBasics";
import { guides } from "./guides";
import { journeyEntries } from "./myJourneyData";
import { developerTools, getToolHref } from "./developerTools";
import { serviceCategories } from "./servicesData";

export interface PlatformResourceItem {
  id: string;
  title: string;
  description: string;
  href: string;
  topic: string;
  badge: string;
  meta: string;
}

function getArticleItem(slug: string, topic: string): PlatformResourceItem | null {
  const art = editorialArticles.find((a) => a.slug === slug);
  if (!art) return null;
  return {
    id: `article-${art.slug}`,
    title: art.title,
    description: art.subtitle || art.excerpt,
    href: `/articles/${art.slug}`,
    topic,
    badge: art.category,
    meta: `${art.readTime} · ${art.publishedDate}`,
  };
}

function getToolItem(slug: string, topic: string): PlatformResourceItem | null {
  const tool = aiTools.find((t) => t.slug === slug);
  if (!tool) return null;
  return {
    id: `aitool-${tool.slug}`,
    title: `${tool.name} — ${tool.category}`,
    description: tool.description,
    href: `/ai-hub/tools/${tool.slug}`,
    topic,
    badge: "AI Tool Review",
    meta: tool.pricing,
  };
}

function getDevToolItem(slug: string, topic: string): PlatformResourceItem | null {
  const tool = developerTools.find((t) => t.slug === slug);
  if (!tool) return null;
  return {
    id: `devtool-${tool.slug}`,
    title: tool.name,
    description: tool.shortDescription,
    href: getToolHref(tool),
    topic,
    badge: tool.category,
    meta: "Browser Tool · Free",
  };
}

function compact(items: Array<PlatformResourceItem | null>): PlatformResourceItem[] {
  return items.filter((item): item is PlatformResourceItem => Boolean(item));
}

/**
 * AI Hub 2.0 discovery taxonomy using existing real tools, tutorials, primers, guides & articles.
 */
export const AI_HUB_CATEGORIES = [
  "AI Tools",
  "AI Tutorials",
  "AI Comparisons",
  "AI for Students",
  "AI for Productivity",
  "AI Image & Design Tools",
] as const;

export function getAiHubDiscoveryResources(): PlatformResourceItem[] {
  const toolEntries = compact([
    getToolItem("chatgpt", "AI Tools"),
    getToolItem("claude", "AI Tools"),
    getToolItem("gemini", "AI Tools"),
    getToolItem("perplexity", "AI Tools"),
    getToolItem("cursor", "AI Tools"),
    getToolItem("canva", "AI Image & Design Tools"),
    getToolItem("gamma", "AI Image & Design Tools"),
    getToolItem("leonardo-ai", "AI Image & Design Tools"),
  ]);

  const articleEntries = compact([
    getArticleItem("how-to-use-ai-to-learn-python", "AI Tutorials"),
    getArticleItem("how-to-write-better-ai-prompts", "AI Tutorials"),
    getArticleItem("building-your-first-ai-workflow", "AI Tutorials"),
    getArticleItem("which-ai-model-is-best-for-different-tasks", "AI Comparisons"),
    getArticleItem("ai-vs-machine-learning-vs-deep-learning", "AI Comparisons"),
    getArticleItem("should-you-build-an-ai-agent-or-workflow", "AI Comparisons"),
    getArticleItem("how-is-ai-changing-education", "AI for Students"),
    getArticleItem("future-of-ai-agents-productivity", "AI for Productivity"),
    getArticleItem("what-happens-when-ai-enters-the-workplace", "AI for Productivity"),
    getArticleItem("canva-magic-studio-review", "AI Image & Design Tools"),
    getArticleItem("creative-workflows-generative-design", "AI Image & Design Tools"),
  ]);

  const primerEntries: PlatformResourceItem[] = aiBasics.slice(0, 6).map((b) => ({
    id: `basic-${b.slug}`,
    title: b.title,
    description: b.description,
    href: `/ai-hub/basics/${b.slug}`,
    topic: "AI Tutorials",
    badge: "AI Explained",
    meta: b.readTime,
  }));

  const guideEntries: PlatformResourceItem[] = guides.map((g) => ({
    id: `guide-${g.slug}`,
    title: g.title,
    description: g.description,
    href: `/ai-hub/guides/${g.slug}`,
    topic:
      g.slug === "ai-for-students"
        ? "AI for Students"
        : g.slug === "ai-content-creation"
          ? "AI Image & Design Tools"
          : g.slug === "ai-for-freelancers"
            ? "AI for Productivity"
            : "AI Tutorials",
    badge: `AI Guide · ${g.category}`,
    meta: g.readTime,
  }));

  return [...toolEntries, ...articleEntries, ...guideEntries, ...primerEntries];
}

/**
 * Build & Code 2.0 tracks powered by verified guides, project build logs, and browser tools.
 */
export const BUILD_CODE_CATEGORIES = [
  "Python",
  "JavaScript",
  "React & Next.js",
  "Web Development",
  "Mobile App Development",
  "Programming Projects",
  "Developer Resources",
] as const;

export function getBuildAndCodeResources(): PlatformResourceItem[] {
  const curated = compact([
    getArticleItem("how-to-use-ai-to-learn-python", "Python"),
    getArticleItem("building-in-public-with-ai", "React & Next.js"),
    getArticleItem("building-your-first-ai-workflow", "Programming Projects"),
    getArticleItem("should-you-build-an-ai-agent-or-workflow", "Programming Projects"),
    getArticleItem("how-to-write-better-ai-prompts", "Developer Resources"),
    getArticleItem("micro-saas-startup-playbook", "Programming Projects"),
    getArticleItem("personal-branding-ui-design-systems", "Web Development"),
    getDevToolItem("javascript-boilerplate-generator", "JavaScript"),
    getDevToolItem("html-boilerplate-generator", "Web Development"),
    getDevToolItem("css-boilerplate-generator", "Web Development"),
    getDevToolItem("json-formatter", "Developer Resources"),
    getDevToolItem("sql-formatter", "Developer Resources"),
    getDevToolItem("git-command-explorer", "Developer Resources"),
    getDevToolItem("gitignore-generator", "Developer Resources"),
    getDevToolItem("regex-tester", "JavaScript"),
  ]);

  const journeyItems: PlatformResourceItem[] = journeyEntries.map((j) => ({
    id: `journey-${j.slug}`,
    title: j.title,
    description: j.subtitle,
    href: j.sourceUrl,
    topic:
      j.slug === "building-contentian"
        ? "React & Next.js"
        : j.slug === "my-ai-workflow"
          ? "Developer Resources"
          : "Programming Projects",
    badge: `Build Log · ${j.theme}`,
    meta: j.readTime,
  }));

  const webServices: PlatformResourceItem[] = serviceCategories
    .filter((s) => s.slug === "website-design-development" || s.slug === "landing-page-design")
    .map((s) => ({
      id: `service-${s.slug}`,
      title: s.title,
      description: s.description,
      href: s.href,
      topic: "Web Development",
      badge: "Build Service",
      meta: "Remote Builds",
    }));

  const mobileNote: PlatformResourceItem = {
    id: "mobile-journey-note",
    title: "Cross-Platform App & Web Engineering Journal",
    description:
      "Honest reflections on building interfaces with TypeScript, React, Next.js, Flutter exploration, and shipping personal projects cleanly.",
    href: "/my-journey",
    topic: "Mobile App Development",
    badge: "Personal Journey",
    meta: "Build Notes",
  };

  return [...curated, ...journeyItems, ...webServices, mobileNote];
}

/**
 * Tech Explained 2.0 topics organized across core technology explainers.
 */
export const TECH_EXPLAINED_CATEGORIES = [
  "Artificial Intelligence",
  "Cloud Computing",
  "Internet & Networking",
  "Cybersecurity",
  "Databases",
  "Emerging Technologies",
] as const;

export function getTechExplainedResources(): PlatformResourceItem[] {
  const articles = compact([
    getArticleItem("how-do-large-language-models-generate-responses", "Artificial Intelligence"),
    getArticleItem("ai-vs-machine-learning-vs-deep-learning", "Artificial Intelligence"),
    getArticleItem("why-do-ai-models-hallucinate", "Artificial Intelligence"),
    getArticleItem("can-ai-actually-reason", "Artificial Intelligence"),
    getArticleItem("what-is-cloud-computing", "Cloud Computing"),
    getArticleItem("building-in-public-with-ai", "Cloud Computing"),
    getArticleItem("what-is-5g-technology", "Internet & Networking"),
    getArticleItem("how-does-ai-use-your-personal-data", "Cybersecurity"),
    getArticleItem("what-are-deepfakes", "Cybersecurity"),
    getArticleItem("what-is-quantum-computing", "Emerging Technologies"),
    getArticleItem("how-does-voice-recognition-work", "Emerging Technologies"),
    getArticleItem("future-of-ai-agents-productivity", "Emerging Technologies"),
    getDevToolItem("database-schema-visualizer", "Databases"),
    getDevToolItem("sql-query-validator", "Databases"),
    getDevToolItem("sql-to-json-converter", "Databases"),
    getDevToolItem("hash-generator", "Cybersecurity"),
  ]);

  const primers: PlatformResourceItem[] = aiBasics
    .filter((b) =>
      [
        "what-is-artificial-intelligence",
        "what-is-generative-ai",
        "what-are-large-language-models",
        "what-is-rag",
        "what-is-ai-vision",
      ].includes(b.slug)
    )
    .map((b) => ({
      id: `tech-basic-${b.slug}`,
      title: b.title,
      description: b.description,
      href: `/ai-hub/basics/${b.slug}`,
      topic: "Artificial Intelligence",
      badge: "Plain-English Primer",
      meta: b.readTime,
    }));

  return [...articles, ...primers];
}

/**
 * Design Studio 2.0 resources combining real UI/UX articles, interactive CSS tools, Canva guides & design services.
 */
export const DESIGN_STUDIO_CATEGORIES = [
  "UI/UX Design",
  "Design Resources",
  "Website Design",
  "Typography",
  "Color Theory",
  "Creative Workflows",
] as const;

export function getDesignStudioResources(): PlatformResourceItem[] {
  const articles = compact([
    getArticleItem("personal-branding-ui-design-systems", "UI/UX Design"),
    getArticleItem("canva-magic-studio-review", "Creative Workflows"),
    getArticleItem("creative-workflows-generative-design", "Creative Workflows"),
    getArticleItem("pinterest-visual-systems", "Typography"),
  ]);

  const cssTools = compact([
    getDevToolItem("css-gradient-generator", "Color Theory"),
    getDevToolItem("color-palette-generator", "Color Theory"),
    getDevToolItem("color-contrast-checker", "Color Theory"),
    getDevToolItem("css-flexbox-playground", "Website Design"),
    getDevToolItem("css-box-shadow-generator", "UI/UX Design"),
    getDevToolItem("css-border-radius-generator", "Design Resources"),
    getDevToolItem("css-boilerplate-generator", "Design Resources"),
  ]);

  const designServices: PlatformResourceItem[] = serviceCategories.map((srv) => ({
    id: `design-srv-${srv.slug}`,
    title: srv.title,
    description: srv.description,
    href: srv.href,
    topic:
      srv.slug === "canva-templates"
        ? "Creative Workflows"
        : srv.slug === "ui-design"
          ? "UI/UX Design"
          : "Website Design",
    badge: "Design Service",
    meta: "Remote Collaboration",
  }));

  return [...articles, ...cssTools, ...designServices];
}
