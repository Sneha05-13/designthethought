import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Code2,
  Cpu,
  Globe,
  Palette,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AsyncMediumFeed from "@/components/medium/AsyncMediumFeed";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import { aiTools } from "@/data/aiTools";
import { developerTools, getToolHref } from "@/data/developerTools";
import {
  editorialArticles,
  getTechSubcategory,
} from "@/data/editorialArticles";

export const metadata: Metadata = buildPageMetadata({
  title: `${siteConfig.name} — ${siteConfig.tagline}`,
  description: siteConfig.description,
  path: "/",
  absoluteTitle: true,
});

export const revalidate = 900;

export default function HomePage() {
  // Featured Articles (3 real high-value articles)
  const featuredThreeSlugs = [
    "how-to-use-ai-to-learn-python",
    "how-to-write-better-ai-prompts",
    "micro-saas-startup-playbook",
  ];

  const featuredArticles = featuredThreeSlugs
    .map((slug) => editorialArticles.find((a) => a.slug === slug))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  const leadFeatured = featuredArticles[0] || editorialArticles[0];
  const secondaryFeatured = featuredArticles.slice(1, 3);

  // Real data slices for Platform Visual Preview & Below-the-Fold Sections
  const previewAiTools = aiTools.filter((t) => t.featured).slice(0, 3);
  const allHighlightedTools = aiTools.slice(0, 6);

  const learnAndBuildArticles = [
    "how-to-use-ai-to-learn-python",
    "building-your-first-ai-workflow",
    "building-in-public-with-ai",
  ]
    .map((slug) => editorialArticles.find((a) => a.slug === slug))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  const techExplainedArticles = [
    "what-is-cloud-computing",
    "how-do-large-language-models-generate-responses",
    "ai-vs-machine-learning-vs-deep-learning",
    "why-do-ai-models-hallucinate",
    "what-is-5g-technology",
    "how-does-ai-use-your-personal-data",
  ]
    .map((slug) => editorialArticles.find((a) => a.slug === slug))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  const freeToolsHighlights = [
    "json-formatter",
    "json-validator",
    "css-gradient-generator",
    "color-contrast-checker",
    "sql-formatter",
    "regex-tester",
  ]
    .map((slug) => developerTools.find((t) => t.slug === slug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const latestUsed = new Set([
    ...featuredArticles.map((a) => a.slug),
    ...learnAndBuildArticles.map((a) => a.slug),
  ]);

  const latestResources = [...editorialArticles]
    .reverse()
    .filter((a) => !latestUsed.has(a.slug))
    .slice(0, 6);

  const capabilities = [
    {
      title: "AI Hub",
      description:
        "Browse plain-English AI guides, comparisons, and evaluations of tools like ChatGPT, Claude, Gemini, and Cursor.",
      href: "/ai-hub",
      icon: Sparkles,
      cta: "Open AI Hub",
    },
    {
      title: "Build & Code",
      description:
        "Follow beginner-friendly Python and web workflows, starter code notes, and honest build logs from real projects.",
      href: "/build-and-code",
      icon: Terminal,
      cta: "Start Building",
    },
    {
      title: "Free Developer Tools",
      description:
        "Format JSON, validate SQL, test regular expressions, and build accessible CSS gradients locally in your browser.",
      href: "/developer-tools",
      icon: Wrench,
      cta: `Use ${developerTools.length} Free Tools`,
    },
    {
      title: "Tech Explained",
      description:
        "Understand cloud infrastructure, 5G networking, LLM generation, data privacy, and security without jargon.",
      href: "/tech-explained",
      icon: Cpu,
      cta: "Read Explainers",
    },
    {
      title: "Design Studio",
      description:
        "Explore UI/UX systems, visual hierarchy, WCAG contrast tools, Canva workflows, and custom web design.",
      href: "/design-studio",
      icon: Palette,
      cta: "Visit Design Studio",
    },
    {
      title: "Editorial Archive",
      description:
        "Read all published long-form essays covering AI, technology, startups, digital strategy, and design craft.",
      href: "/tech-articles",
      icon: BookOpen,
      cta: `Browse ${editorialArticles.length} Articles`,
    },
  ];

  const discoveryStrip = [
    { label: "AI Tools", href: "/ai-hub/tools", icon: Sparkles },
    { label: "Programming", href: "/build-and-code", icon: Terminal },
    { label: "Web Development", href: "/build-and-code", icon: Globe },
    { label: "Technology", href: "/tech-explained", icon: Cpu },
    { label: "Design", href: "/design-studio", icon: Palette },
  ];

  const breadcrumbsSchema = buildBreadcrumbSchema(
    [{ name: "Home", url: "/" }],
    siteConfig.url
  );

  const platformSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: siteConfig.url,
    inLanguage: "en",
    isPartOf: {
      "@id": `${siteConfig.url}/#website`,
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: [
        { "@type": "ListItem", position: 1, url: siteConfig.getCanonicalUrl("/ai-hub"), name: "AI Hub" },
        { "@type": "ListItem", position: 2, url: siteConfig.getCanonicalUrl("/build-and-code"), name: "Build & Code" },
        { "@type": "ListItem", position: 3, url: siteConfig.getCanonicalUrl("/tech-explained"), name: "Tech Explained" },
        { "@type": "ListItem", position: 4, url: siteConfig.getCanonicalUrl("/developer-tools"), name: "Free Developer Tools" },
        { "@type": "ListItem", position: 5, url: siteConfig.getCanonicalUrl("/design-studio"), name: "Design Studio" },
        { "@type": "ListItem", position: 6, url: siteConfig.getCanonicalUrl("/tech-articles"), name: "Tech Articles Archive" },
      ],
    },
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#FFFFFF] dark:bg-[#0F1821] text-[#0F172A] dark:text-[#EAF2F8] transition-colors">
      <JsonLd data={[breadcrumbsSchema, platformSchema]} />
      <Navbar />

      <main className="flex-1 w-full">
        {/* 1. CENTERED SAAS-EDITORIAL HERO */}
        <section className="relative w-full bg-gradient-to-b from-[#F4F9FD] via-[#FFFFFF] to-[#FFFFFF] dark:from-[#0F1821] dark:via-[#111C26] dark:to-[#0F1821] pt-14 pb-12 sm:pt-20 sm:pb-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            {/* Small Announcement Line */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#DBEAFE] dark:border-[#24384A] bg-[#EFF6FF] dark:bg-[#172837] text-[#1D4ED8] dark:text-[#7DAAC9] text-xs font-heading font-semibold mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] dark:bg-[#7DAAC9]" />
              <span>Explore ideas. Learn skills. Build something useful.</span>
            </div>

            {/* Centered Bold Hero Headline */}
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[62px] font-extrabold tracking-[-0.03em] leading-[1.06] text-[#0F172A] dark:text-[#EAF2F8] mb-5 max-w-4xl mx-auto">
              Turn your ideas into{" "}
              <span className="bg-gradient-to-r from-[#2563EB] to-[#0284C7] dark:from-[#60A5FA] dark:to-[#38BDF8] bg-clip-text text-transparent">
                something real.
              </span>
            </h1>

            {/* Supporting Subtitle */}
            <p className="text-base sm:text-lg lg:text-[19px] text-[#475569] dark:text-[#9BB0C2] leading-[1.7] max-w-2xl mx-auto mb-8">
              Discover practical AI tools, learn programming, understand technology and create
              things that make a difference.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center justify-center gap-3.5 mb-12">
              <Link
                href="/tech-articles"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-heading text-sm font-semibold shadow-sm transition-colors"
              >
                <span>Explore Articles</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/developer-tools"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#CBD5E1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] hover:border-[#93C5FD] hover:bg-[#F8FAFC] dark:hover:bg-[#172837] text-[#0F172A] dark:text-[#EAF2F8] font-heading text-sm font-semibold transition-colors"
              >
                <span>Discover Free Tools</span>
              </Link>
            </div>

            {/* 2. DISCOVERY STRIP */}
            <nav
              aria-label="Platform topics"
              className="pt-7 pb-2 border-t border-[#E2E8F0] dark:border-[#24384A] flex flex-wrap items-center justify-center gap-x-7 gap-y-3"
            >
              {discoveryStrip.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-heading font-medium text-[#64748B] dark:text-[#9BB0C2] hover:text-[#2563EB] dark:hover:text-[#7DAAC9] transition-colors"
                  >
                    <Icon className="w-4 h-4 text-[#2563EB] dark:text-[#7DAAC9]" aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* 3. MAIN VISUAL PREVIEW (Live Platform Workspace Composition) */}
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
            <div className="rounded-2xl border border-[#DBEAFE] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] shadow-[0_24px_60px_-20px_rgba(37,99,235,0.16)] overflow-hidden">
              {/* Browser-style Frame Header */}
              <div className="px-4 sm:px-6 py-3 border-b border-[#E2E8F0] dark:border-[#24384A] bg-[#F8FBFF] dark:bg-[#13222F] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1] dark:bg-[#33536D]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1] dark:bg-[#33536D]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1] dark:bg-[#33536D]" />
                  <span className="ml-2 font-mono text-[11px] text-[#64748B] dark:text-[#9BB0C2]">
                    designthethought.com · AI, Code, Technology &amp; Tools
                  </span>
                </div>
                <div className="hidden sm:flex items-center gap-2 text-[11px] font-heading font-semibold text-[#2563EB] dark:text-[#7DAAC9]">
                  <span>{editorialArticles.length} Articles</span>
                  <span className="text-[#CBD5E1]">·</span>
                  <span>{developerTools.length} Free Tools</span>
                  <span className="text-[#CBD5E1]">·</span>
                  <span>{aiTools.length} AI Reviews</span>
                </div>
              </div>

              {/* 4-Quadrant Live Platform Composition */}
              <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-5 bg-[#FFFFFF] dark:bg-[#15212C]">
                {/* Left Column: AI Tool Discovery + Free Developer Tools */}
                <div className="lg:col-span-5 flex flex-col gap-5">
                  {/* AI Tool Discovery Preview Card */}
                  <div className="rounded-xl border border-[#E2E8F0] dark:border-[#24384A] bg-[#F8FBFF] dark:bg-[#0F1821] p-4 sm:p-5">
                    <div className="flex items-center justify-between mb-3">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.08em] font-bold text-[#2563EB] dark:text-[#7DAAC9]">
                        <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>AI Tool Discovery</span>
                      </span>
                      <Link
                        href="/ai-hub/tools"
                        className="text-xs font-heading font-semibold text-[#475569] dark:text-[#9BB0C2] hover:text-[#2563EB]"
                      >
                        Directory &rarr;
                      </Link>
                    </div>
                    <div className="space-y-2.5">
                      {previewAiTools.map((tool) => (
                        <Link
                          key={tool.slug}
                          href={`/ai-hub/tools/${tool.slug}`}
                          className="group flex items-center justify-between gap-3 p-3 rounded-lg bg-[#FFFFFF] dark:bg-[#15212C] border border-[#E2E8F0] dark:border-[#24384A] hover:border-[#93C5FD] transition-colors"
                        >
                          <div className="min-w-0">
                            <span className="font-heading text-sm font-bold text-[#0F172A] dark:text-[#EAF2F8] group-hover:text-[#2563EB] block truncate">
                              {tool.name}
                            </span>
                            <span className="text-xs text-[#64748B] dark:text-[#9BB0C2] block truncate">
                              {tool.category} · {tool.pricing}
                            </span>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#2563EB] shrink-0" aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Free Developer Tools Preview Card */}
                  <div className="rounded-xl border border-[#E2E8F0] dark:border-[#24384A] bg-[#F8FBFF] dark:bg-[#0F1821] p-4 sm:p-5">
                    <div className="flex items-center justify-between mb-3">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.08em] font-bold text-[#2563EB] dark:text-[#7DAAC9]">
                        <Wrench className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Free Developer Tools</span>
                      </span>
                      <Link
                        href="/developer-tools"
                        className="text-xs font-heading font-semibold text-[#475569] dark:text-[#9BB0C2] hover:text-[#2563EB]"
                      >
                        All {developerTools.length} &rarr;
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {freeToolsHighlights.slice(0, 4).map((tool) => (
                        <Link
                          key={tool.slug}
                          href={getToolHref(tool)}
                          className="p-2.5 rounded-lg bg-[#FFFFFF] dark:bg-[#15212C] border border-[#E2E8F0] dark:border-[#24384A] hover:border-[#93C5FD] transition-colors"
                        >
                          <span className="font-heading text-xs font-bold text-[#0F172A] dark:text-[#EAF2F8] block truncate">
                            {tool.name}
                          </span>
                          <span className="font-mono text-[10px] text-[#64748B] dark:text-[#9BB0C2] block truncate mt-0.5">
                            {tool.category}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column: Programming Tutorial Highlight + Featured Tech Articles */}
                <div className="lg:col-span-7 flex flex-col gap-5">
                  {/* Programming Tutorial Preview Card */}
                  <div className="rounded-xl border border-[#DBEAFE] dark:border-[#24384A] bg-gradient-to-br from-[#EFF6FF] to-[#FFFFFF] dark:from-[#13222F] dark:to-[#15212C] p-5">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.08em] font-bold text-[#2563EB] dark:text-[#7DAAC9]">
                        <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Programming &amp; Build Guide</span>
                      </span>
                      <span className="text-[11px] font-mono text-[#64748B] dark:text-[#9BB0C2]">
                        Python · Step-by-Step
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                      <div className="sm:col-span-7">
                        <Link
                          href="/articles/how-to-use-ai-to-learn-python"
                          className="font-heading text-lg font-bold text-[#0F172A] dark:text-[#EAF2F8] hover:text-[#2563EB] transition-colors leading-snug block mb-2"
                        >
                          How to Use AI to Learn Python: A Beginner&apos;s Guide
                        </Link>
                        <p className="text-xs sm:text-sm text-[#475569] dark:text-[#9BB0C2] leading-relaxed mb-3">
                          Verified beginner Python snippets, 10 copyable learning prompts, a 7-day plan, and 3 console projects.
                        </p>
                        <Link
                          href="/articles/how-to-use-ai-to-learn-python"
                          className="inline-flex items-center gap-1 font-heading text-xs font-semibold text-[#2563EB] dark:text-[#7DAAC9] hover:underline"
                        >
                          <span>Read tutorial</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                      </div>

                      <div className="sm:col-span-5 rounded-lg bg-[#0F172A] text-[#E2E8F0] p-3.5 font-mono text-[11px] leading-relaxed border border-[#1E293B]">
                        <span className="block text-[#60A5FA] mb-1"># monthly_expenses.py</span>
                        <code>
                          total = 0<br />
                          for cat, amt in expenses.items():<br />
                          &nbsp;&nbsp;total += amt<br />
                          print(&quot;Total:&quot;, total)
                        </code>
                      </div>
                    </div>
                  </div>

                  {/* Featured Technology Articles Preview */}
                  <div className="rounded-xl border border-[#E2E8F0] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#0F1821] p-5 flex-1">
                    <div className="flex items-center justify-between mb-3.5">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.08em] font-bold text-[#2563EB] dark:text-[#7DAAC9]">
                        <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Featured Technology Explainers</span>
                      </span>
                      <Link
                        href="/tech-explained"
                        className="text-xs font-heading font-semibold text-[#475569] dark:text-[#9BB0C2] hover:text-[#2563EB]"
                      >
                        Tech Explained &rarr;
                      </Link>
                    </div>

                    <div className="divide-y divide-[#E2E8F0] dark:divide-[#24384A]">
                      {techExplainedArticles.slice(0, 3).map((art) => (
                        <Link
                          key={art.slug}
                          href={`/articles/${art.slug}`}
                          className="group py-3 first:pt-1 last:pb-0 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <span className="font-heading text-sm font-bold text-[#0F172A] dark:text-[#EAF2F8] group-hover:text-[#2563EB] block truncate transition-colors">
                              {art.title}
                            </span>
                            <span className="text-xs text-[#64748B] dark:text-[#9BB0C2]">
                              {art.readTime} · {art.publishedDate}
                            </span>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#2563EB] shrink-0" aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. EXPLORE WHAT YOU CAN DO */}
        <section className="w-full border-t border-[#E2E8F0] dark:border-[#24384A] bg-[#F8FBFF] dark:bg-[#13222F] py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-[#2563EB] dark:text-[#7DAAC9] block mb-2">
                Platform Architecture
              </span>
              <h2 className="font-heading text-3xl sm:text-[36px] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-[#EAF2F8] mb-3">
                Explore What You Can Do
              </h2>
              <p className="text-base text-[#475569] dark:text-[#9BB0C2] leading-[1.7]">
                One clean, connected space across AI discovery, coding practice, explained technology,
                free browser utilities, and design craft.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {capabilities.map((cap) => {
                const Icon = cap.icon;
                return (
                  <Link
                    key={cap.href}
                    href={cap.href}
                    className="group rounded-xl border border-[#E2E8F0] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] p-6 sm:p-7 editorial-card flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] dark:bg-[#172837] border border-[#DBEAFE] dark:border-[#24384A] text-[#2563EB] dark:text-[#7DAAC9] flex items-center justify-center mb-4">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-heading text-xl font-bold text-[#0F172A] dark:text-[#EAF2F8] group-hover:text-[#2563EB] dark:group-hover:text-[#7DAAC9] mb-2 transition-colors">
                        {cap.title}
                      </h3>
                      <p className="text-sm text-[#475569] dark:text-[#9BB0C2] leading-[1.68]">
                        {cap.description}
                      </p>
                    </div>

                    <span className="mt-5 pt-4 border-t border-[#E2E8F0] dark:border-[#24384A] font-heading text-xs font-semibold text-[#2563EB] dark:text-[#7DAAC9] inline-flex items-center gap-1.5">
                      <span>{cap.cta}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. DISCOVER AI TOOLS */}
        <section className="w-full border-t border-[#E2E8F0] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#0F1821] py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 mb-9 border-b border-[#E2E8F0] dark:border-[#24384A]">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-[#2563EB] dark:text-[#7DAAC9] block mb-1.5">
                  AI Hub Directory
                </span>
                <h2 className="font-heading text-3xl sm:text-[34px] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-[#EAF2F8]">
                  Discover AI Tools
                </h2>
              </div>
              <Link
                href="/ai-hub"
                className="font-heading text-xs font-semibold uppercase tracking-[0.08em] text-[#2563EB] dark:text-[#7DAAC9] hover:underline inline-flex items-center gap-1"
              >
                <span>Explore AI Hub ({aiTools.length} Tools)</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {allHighlightedTools.map((tool) => (
                <Link
                  key={tool.slug}
                  href={`/ai-hub/tools/${tool.slug}`}
                  className="group rounded-xl border border-[#E2E8F0] dark:border-[#24384A] bg-[#F8FBFF] dark:bg-[#15212C] p-6 editorial-card flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#EFF6FF] dark:bg-[#172837] border border-[#DBEAFE] dark:border-[#24384A] font-mono text-[10px] uppercase tracking-[0.08em] font-semibold text-[#1D4ED8] dark:text-[#7DAAC9]">
                        {tool.category}
                      </span>
                      <span className="font-mono text-[11px] text-[#64748B] dark:text-[#9BB0C2]">
                        {tool.pricing}
                      </span>
                    </div>
                    <h3 className="font-heading text-lg font-bold text-[#0F172A] dark:text-[#EAF2F8] group-hover:text-[#2563EB] mb-2 transition-colors">
                      {tool.name}
                    </h3>
                    <p className="text-sm text-[#475569] dark:text-[#9BB0C2] leading-[1.68] line-clamp-2">
                      {tool.description}
                    </p>
                  </div>
                  <span className="mt-4 pt-3 border-t border-[#E2E8F0] dark:border-[#24384A] font-heading text-xs font-semibold text-[#0F172A] dark:text-[#EAF2F8] group-hover:text-[#2563EB] inline-flex items-center gap-1">
                    <span>Read overview</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 6. LEARN & BUILD + 7. FREE DEVELOPER TOOLS (Side-by-Side Balanced Composition) */}
        <section className="w-full border-t border-[#E2E8F0] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#13222F] py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Learn & Build */}
            <div className="lg:col-span-6 rounded-2xl border border-[#E2E8F0] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-[#E2E8F0] dark:border-[#24384A]">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-[#2563EB] dark:text-[#7DAAC9] block mb-1">
                      Practical Tutorials
                    </span>
                    <h2 className="font-heading text-2xl sm:text-[28px] font-extrabold text-[#0F172A] dark:text-[#EAF2F8]">
                      Learn &amp; Build
                    </h2>
                  </div>
                  <Link
                    href="/build-and-code"
                    className="font-heading text-xs font-semibold text-[#2563EB] dark:text-[#7DAAC9] hover:underline"
                  >
                    Build &amp; Code &rarr;
                  </Link>
                </div>

                <div className="divide-y divide-[#E2E8F0] dark:divide-[#24384A]">
                  {learnAndBuildArticles.map((art) => (
                    <Link
                      key={art.slug}
                      href={`/articles/${art.slug}`}
                      className="group py-4 first:pt-1 block"
                    >
                      <span className="font-mono text-[10px] uppercase tracking-[0.08em] font-semibold text-[#2563EB] dark:text-[#7DAAC9] block mb-1">
                        {art.readTime} · {art.publishedDate}
                      </span>
                      <h3 className="font-heading text-lg font-bold text-[#0F172A] dark:text-[#EAF2F8] group-hover:text-[#2563EB] mb-1 transition-colors">
                        {art.title}
                      </h3>
                      <p className="text-sm text-[#475569] dark:text-[#9BB0C2] line-clamp-2 leading-relaxed">
                        {art.subtitle || art.excerpt}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-5 mt-4 border-t border-[#E2E8F0] dark:border-[#24384A] flex flex-wrap items-center justify-between gap-3">
                <Link
                  href="/build-and-code"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#EFF6FF] dark:bg-[#172837] text-[#1D4ED8] dark:text-[#7DAAC9] font-heading text-xs font-semibold hover:bg-[#DBEAFE] transition-colors"
                >
                  <span>Explore Build &amp; Code</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/my-journey"
                  className="font-heading text-xs font-semibold text-[#475569] dark:text-[#9BB0C2] hover:text-[#2563EB]"
                >
                  Read Personal Build Logs &rarr;
                </Link>
              </div>
            </div>

            {/* Free Developer Tools */}
            <div className="lg:col-span-6 rounded-2xl border border-[#DBEAFE] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-[#E2E8F0] dark:border-[#24384A]">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-[#2563EB] dark:text-[#7DAAC9] block mb-1">
                      Browser Utilities · Zero Uploads
                    </span>
                    <h2 className="font-heading text-2xl sm:text-[28px] font-extrabold text-[#0F172A] dark:text-[#EAF2F8]">
                      Free Developer Tools
                    </h2>
                  </div>
                  <Link
                    href="/developer-tools"
                    className="font-heading text-xs font-semibold text-[#2563EB] dark:text-[#7DAAC9] hover:underline"
                  >
                    All {developerTools.length} &rarr;
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {freeToolsHighlights.map((tool) => (
                    <Link
                      key={tool.slug}
                      href={getToolHref(tool)}
                      className="group p-4 rounded-xl border border-[#E2E8F0] dark:border-[#24384A] bg-[#F8FBFF] dark:bg-[#0F1821] hover:border-[#93C5FD] transition-colors"
                    >
                      <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#2563EB] dark:text-[#7DAAC9] font-semibold block mb-1">
                        {tool.category}
                      </span>
                      <h3 className="font-heading text-sm font-bold text-[#0F172A] dark:text-[#EAF2F8] group-hover:text-[#2563EB] mb-1 transition-colors">
                        {tool.name}
                      </h3>
                      <p className="text-xs text-[#64748B] dark:text-[#9BB0C2] line-clamp-2 leading-relaxed">
                        {tool.shortDescription}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-5 mt-5 border-t border-[#E2E8F0] dark:border-[#24384A] flex flex-wrap items-center justify-between gap-3">
                <Link
                  href="/developer-tools"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-heading text-xs font-semibold transition-colors"
                >
                  <span>Open All {developerTools.length} Free Tools</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/design-studio"
                  className="font-heading text-xs font-semibold text-[#475569] dark:text-[#9BB0C2] hover:text-[#2563EB]"
                >
                  Design &amp; CSS Studio &rarr;
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 8. TECHNOLOGY EXPLAINED */}
        <section className="w-full border-t border-[#E2E8F0] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#0F1821] py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 mb-9 border-b border-[#E2E8F0] dark:border-[#24384A]">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-[#2563EB] dark:text-[#7DAAC9] block mb-1.5">
                  Plain-English Deep Dives
                </span>
                <h2 className="font-heading text-3xl sm:text-[34px] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-[#EAF2F8]">
                  Technology Explained
                </h2>
              </div>
              <Link
                href="/tech-explained"
                className="font-heading text-xs font-semibold uppercase tracking-[0.08em] text-[#2563EB] dark:text-[#7DAAC9] hover:underline inline-flex items-center gap-1"
              >
                <span>Open Tech Explained</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {techExplainedArticles.map((art) => (
                <Link
                  key={art.slug}
                  href={`/articles/${art.slug}`}
                  className="group rounded-xl border border-[#E2E8F0] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] p-6 editorial-card flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.08em] text-[#64748B] dark:text-[#9BB0C2] mb-3">
                      <span className="text-[#2563EB] dark:text-[#7DAAC9] font-semibold">
                        {getTechSubcategory(art).label}
                      </span>
                      <span>{art.readTime}</span>
                    </div>
                    <h3 className="font-heading text-lg font-bold text-[#0F172A] dark:text-[#EAF2F8] group-hover:text-[#2563EB] leading-snug mb-2 transition-colors">
                      {art.title}
                    </h3>
                    <p className="text-sm text-[#475569] dark:text-[#9BB0C2] leading-relaxed line-clamp-3">
                      {art.subtitle || art.excerpt}
                    </p>
                  </div>
                  <span className="mt-4 pt-3 border-t border-[#E2E8F0] dark:border-[#24384A] font-heading text-xs font-semibold text-[#0F172A] dark:text-[#EAF2F8] group-hover:text-[#2563EB] inline-flex items-center gap-1">
                    <span>Read explainer</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 9. FEATURED ARTICLES */}
        {leadFeatured && (
          <section className="w-full border-t border-[#E2E8F0] dark:border-[#24384A] bg-[#F8FBFF] dark:bg-[#13222F] py-16 sm:py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 mb-9 border-b border-[#E2E8F0] dark:border-[#24384A]">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-[#2563EB] dark:text-[#7DAAC9] block mb-1.5">
                    Editor&apos;s Picks
                  </span>
                  <h2 className="font-heading text-3xl sm:text-[34px] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-[#EAF2F8]">
                    Featured Articles
                  </h2>
                </div>
                <Link
                  href="/tech-articles"
                  className="font-heading text-xs font-semibold uppercase tracking-[0.08em] text-[#2563EB] dark:text-[#7DAAC9] hover:underline inline-flex items-center gap-1"
                >
                  <span>Browse All {editorialArticles.length} Articles</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                <article className="lg:col-span-7 group rounded-2xl border border-[#DBEAFE] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    {leadFeatured.coverImage && (
                      <Link
                        href={`/articles/${leadFeatured.slug}`}
                        className="block mb-5 overflow-hidden rounded-xl border border-[#E2E8F0] dark:border-[#24384A]"
                      >
                        <Image
                          src={leadFeatured.coverImage}
                          alt={leadFeatured.coverAlt}
                          width={1200}
                          height={675}
                          className="w-full h-auto object-cover"
                        />
                      </Link>
                    )}

                    <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs uppercase tracking-[0.08em] text-[#64748B] dark:text-[#9BB0C2] mb-3">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#EFF6FF] dark:bg-[#172837] border border-[#DBEAFE] dark:border-[#24384A] text-[#1D4ED8] dark:text-[#7DAAC9] font-semibold">
                        {getTechSubcategory(leadFeatured).label}
                      </span>
                      <span>{leadFeatured.publishedDate}</span>
                      <span>·</span>
                      <span>{leadFeatured.readTime}</span>
                    </div>

                    <h3 className="font-heading text-2xl sm:text-[28px] font-extrabold text-[#0F172A] dark:text-[#EAF2F8] group-hover:text-[#2563EB] transition-colors leading-[1.2] mb-3">
                      <Link href={`/articles/${leadFeatured.slug}`}>{leadFeatured.title}</Link>
                    </h3>

                    <p className="text-base text-[#475569] dark:text-[#9BB0C2] leading-[1.7] mb-5">
                      {leadFeatured.subtitle || leadFeatured.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E2E8F0] dark:border-[#24384A] flex items-center justify-between text-xs">
                    <span className="font-heading font-semibold text-[#64748B] dark:text-[#9BB0C2]">
                      {leadFeatured.author.name}
                    </span>
                    <Link
                      href={`/articles/${leadFeatured.slug}`}
                      className="px-4 py-2 rounded-full bg-[#EFF6FF] dark:bg-[#172837] font-heading font-semibold text-[#1D4ED8] dark:text-[#7DAAC9] hover:bg-[#2563EB] hover:text-white inline-flex items-center gap-1 transition-colors"
                    >
                      <span>Read full guide</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>

                <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                  {secondaryFeatured.map((article, idx) => (
                    <article
                      key={article.slug}
                      className="group flex-1 rounded-2xl border border-[#E2E8F0] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] p-6 sm:p-7 editorial-card flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#64748B] dark:text-[#9BB0C2] mb-3">
                          <span className="text-[#2563EB] dark:text-[#7DAAC9] font-semibold">
                            0{idx + 2} · {getTechSubcategory(article).label}
                          </span>
                          <span>
                            {article.publishedDate} · {article.readTime}
                          </span>
                        </div>
                        <h3 className="font-heading text-xl font-bold text-[#0F172A] dark:text-[#EAF2F8] group-hover:text-[#2563EB] transition-colors leading-snug mb-2.5">
                          <Link href={`/articles/${article.slug}`}>{article.title}</Link>
                        </h3>
                        <p className="text-sm text-[#475569] dark:text-[#9BB0C2] line-clamp-3 leading-[1.68]">
                          {article.subtitle || article.excerpt}
                        </p>
                      </div>

                      <Link
                        href={`/articles/${article.slug}`}
                        className="mt-5 pt-3.5 border-t border-[#E2E8F0] dark:border-[#24384A] font-heading text-xs font-semibold text-[#0F172A] dark:text-[#EAF2F8] group-hover:text-[#2563EB] inline-flex items-center gap-1 transition-colors w-fit"
                      >
                        <span>Read article</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 10. LATEST RESOURCES */}
        <section className="w-full border-t border-[#E2E8F0] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#0F1821] py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 mb-8 border-b border-[#E2E8F0] dark:border-[#24384A]">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-[#2563EB] dark:text-[#7DAAC9] block mb-1.5">
                  Freshly Published
                </span>
                <h2 className="font-heading text-3xl sm:text-[34px] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-[#EAF2F8]">
                  Latest Resources
                </h2>
              </div>
              <Link
                href="/tech-articles#articles"
                className="px-4 py-2 rounded-full border border-[#CBD5E1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] font-heading text-xs font-semibold text-[#0F172A] dark:text-[#EAF2F8] hover:border-[#93C5FD] hover:text-[#2563EB] inline-flex items-center gap-1.5 transition-colors w-fit"
              >
                <span>View Full Archive</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {latestResources.map((article) => (
                <article
                  key={article.slug}
                  className="group rounded-xl border border-[#E2E8F0] dark:border-[#24384A] bg-[#F8FBFF] dark:bg-[#15212C] p-6 editorial-card flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.08em] text-[#64748B] dark:text-[#9BB0C2] mb-3">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FFFFFF] dark:bg-[#172837] border border-[#E2E8F0] dark:border-[#24384A] text-[#1D4ED8] dark:text-[#7DAAC9] font-semibold">
                        {getTechSubcategory(article).label}
                      </span>
                      <span>{article.readTime}</span>
                    </div>

                    <h3 className="font-heading text-lg font-bold text-[#0F172A] dark:text-[#EAF2F8] group-hover:text-[#2563EB] transition-colors mb-2 leading-snug">
                      <Link href={`/articles/${article.slug}`}>{article.title}</Link>
                    </h3>

                    <p className="text-sm text-[#475569] dark:text-[#9BB0C2] leading-[1.68] line-clamp-2 mb-4">
                      {article.subtitle || article.excerpt}
                    </p>
                  </div>

                  <Link
                    href={`/articles/${article.slug}`}
                    className="pt-3 border-t border-[#E2E8F0] dark:border-[#24384A] font-heading text-xs font-semibold text-[#0F172A] dark:text-[#EAF2F8] group-hover:text-[#2563EB] inline-flex items-center gap-1 transition-colors"
                  >
                    <span>Read resource</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Secondary Medium Syndication */}
        <AsyncMediumFeed
          section="all"
          eyebrow="Also on Medium · @learnwithme24"
          heading="Companion Notes Published on Medium"
          subheading="Secondary stories synced from Medium across programming, web engineering, and AI experiments."
          limit={5}
          variant="featured-split"
          band="pale"
        />

        {/* 11. CLEAN FINAL CTA BANNER */}
        <section className="w-full border-t border-[#DBEAFE] dark:border-[#24384A] bg-gradient-to-b from-[#EFF6FF] to-[#FFFFFF] dark:from-[#13222F] dark:to-[#0F1821] py-16 sm:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-[#2563EB] dark:text-[#7DAAC9] block mb-3">
              Design The Thought · {siteConfig.subTagline}
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-[#EAF2F8] mb-4">
              Ready to explore, learn, and build?
            </h2>
            <p className="text-base sm:text-lg text-[#475569] dark:text-[#9BB0C2] leading-[1.7] max-w-2xl mx-auto mb-8">
              Jump into practical articles, compare AI tools, experiment with free browser
              utilities, or reach out for custom web and design work.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/tech-articles"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-heading text-sm font-semibold shadow-sm transition-colors"
              >
                <span>Explore Articles</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/developer-tools"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#CBD5E1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] hover:border-[#93C5FD] text-[#0F172A] dark:text-[#EAF2F8] font-heading text-sm font-semibold transition-colors"
              >
                <span>Discover Free Tools</span>
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#CBD5E1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] hover:border-[#93C5FD] text-[#0F172A] dark:text-[#EAF2F8] font-heading text-sm font-semibold transition-colors"
              >
                <span>Design &amp; Web Services</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
