import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import NewsletterSignup from "@/components/editorial/NewsletterSignup";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import { aiTools } from "@/data/aiTools";
import { aiBasics } from "@/data/aiBasics";
import { guides } from "@/data/guides";
import { journeyEntries } from "@/data/myJourneyData";
import {
  editorialArticles,
  TECH_ARTICLE_SUBCATEGORIES,
  getArticlesByTechSubcategory,
  getTechSubcategory,
} from "@/data/editorialArticles";

export const metadata: Metadata = buildPageMetadata({
  title: "Design The Thought — Artificial Intelligence, Technology & Personal Notes",
  description:
    "Explore technology, understand artificial intelligence, and read honest notes on AI & Tech, Startups & Biz, and Design & Growth.",
  path: "/",
  absoluteTitle: true,
});

const CATEGORY_VISUALS: Record<string, { image: string; alt: string }> = {
  "ai-tech": {
    image: "/images/editorial/ai-frontier.jpg",
    alt: "Deep neural light structure representing AI and emerging technology",
  },
  "startups-biz": {
    image: "/images/editorial/tech-workspace.jpg",
    alt: "Minimal modern desk workspace for founder strategy and startup research",
  },
  "design-growth": {
    image: "/images/editorial/web-engineering.jpg",
    alt: "Editorial design sketchbooks, laptop, and warm ceramic cup",
  },
};

export default function HomePage() {
  const featuredArticle =
    editorialArticles.find(
      (a) => a.slug === "how-do-large-language-models-generate-responses"
    ) || editorialArticles[0];

  const featuredTools = aiTools.filter((t) => t.featured).slice(0, 4);
  const featuredBasics = aiBasics.slice(0, 3);

  const editorDispatches = [
    editorialArticles.find((a) => a.categorySlug === "ai-tech" && a.slug !== featuredArticle?.slug),
    editorialArticles.find((a) => a.categorySlug === "startups-biz"),
    editorialArticles.find((a) => a.categorySlug === "design-growth"),
  ].filter((a): a is NonNullable<typeof a> => Boolean(a));

  const dispatchSlugs = new Set([featuredArticle?.slug, ...editorDispatches.map((d) => d.slug)]);

  const latestArticles = [
    ...editorialArticles.filter((a) => a.categorySlug === "ai-tech" && !dispatchSlugs.has(a.slug)).slice(0, 2),
    ...editorialArticles.filter((a) => a.categorySlug === "startups-biz" && !dispatchSlugs.has(a.slug)).slice(0, 2),
    ...editorialArticles.filter((a) => a.categorySlug === "design-growth" && !dispatchSlugs.has(a.slug)).slice(0, 2),
  ];

  const breadcrumbsSchema = buildBreadcrumbSchema(
    [{ name: "Home", url: "/" }],
    siteConfig.url
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F3] dark:bg-[#141412] text-[#252522] dark:text-[#F2EFE9] transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />

      <main className="flex-1">
        {/* 1. EDITORIAL HERO */}
        <section className="pt-12 sm:pt-16 pb-14 border-b border-[#E7E3DB] dark:border-[#2B2924] bg-[#FFFFFF] dark:bg-[#1B1A17]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[4px] bg-[#F8F7F3] dark:bg-[#141412] border border-[#E7E3DB] dark:border-[#2B2924] mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C87550]" />
                  <span className="font-heading text-[11px] uppercase tracking-[0.1em] text-[#5E5B54] dark:text-[#B5B1A8] font-semibold">
                    Independent Publication · AI, Engineering &amp; Ideas
                  </span>
                </div>
                <h1 className="font-heading text-[40px] sm:text-[54px] lg:text-[62px] font-bold tracking-[-0.03em] text-[#252522] dark:text-[#F2EFE9] leading-[1.06] mb-6">
                  Stay Curious.
                  <br />
                  <span className="text-[#C87550]">Discover More.</span>
                </h1>
                <p className="text-base sm:text-lg text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.7] max-w-xl mb-8">
                  Practical AI tool evaluations, deeply researched essays across technology, startups, and design, and honest build logs from turning ideas into working software.
                </p>
                <div className="flex flex-wrap items-center gap-3.5 mb-10">
                  <Link
                    href="/ai-hub"
                    className="px-6 py-3 rounded-[4px] bg-[#252522] dark:bg-[#F2EFE9] text-[#F8F7F3] dark:text-[#141412] font-heading text-sm font-semibold hover:bg-[#C87550] dark:hover:bg-[#C87550] dark:hover:text-white transition-colors"
                  >
                    Explore AI Hub &rarr;
                  </Link>
                  <Link
                    href="/tech-articles"
                    className="px-6 py-3 rounded-[4px] border border-[#E7E3DB] dark:border-[#2B2924] bg-[#F8F7F3] dark:bg-[#141412] font-heading text-sm font-semibold text-[#252522] dark:text-[#F2EFE9] hover:border-[#C87550] transition-colors"
                  >
                    Read Tech Articles
                  </Link>
                </div>

                {/* Publication Index Strip */}
                <div className="pt-6 border-t border-[#E7E3DB] dark:border-[#2B2924] grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <Link href="/ai-hub/tools" className="group">
                    <span className="block font-heading text-xl font-bold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors">
                      {aiTools.length}
                    </span>
                    <span className="font-heading text-xs font-medium text-[#5E5B54] dark:text-[#B5B1A8]">
                      AI Tools Reviewed
                    </span>
                  </Link>
                  <Link href="/tech-articles" className="group">
                    <span className="block font-heading text-xl font-bold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors">
                      {editorialArticles.length}
                    </span>
                    <span className="font-heading text-xs font-medium text-[#5E5B54] dark:text-[#B5B1A8]">
                      Published Essays
                    </span>
                  </Link>
                  <Link href="/ai-hub/basics" className="group">
                    <span className="block font-heading text-xl font-bold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors">
                      {aiBasics.length + guides.length}
                    </span>
                    <span className="font-heading text-xs font-medium text-[#5E5B54] dark:text-[#B5B1A8]">
                      Primers &amp; Guides
                    </span>
                  </Link>
                  <Link href="/my-journey" className="group">
                    <span className="block font-heading text-xl font-bold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors">
                      {journeyEntries.length}
                    </span>
                    <span className="font-heading text-xs font-medium text-[#5E5B54] dark:text-[#B5B1A8]">
                      Journey Logs
                    </span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <figure className="border border-[#E7E3DB] dark:border-[#2B2924] bg-[#EEEAE2] dark:bg-[#24221E] overflow-hidden group">
                  <div className="relative h-72 sm:h-96 w-full overflow-hidden">
                    <Image
                      src="/images/editorial/hero-editorial.jpg"
                      alt="Architectural sunlit minimalist desk with notebook, coffee cup, and pen"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover group-hover:scale-[1.02] transition-transform duration-700"
                    />
                  </div>
                  <figcaption className="px-4 py-3 text-xs text-[#5E5B54] dark:text-[#B5B1A8] bg-[#F8F7F3] dark:bg-[#141412] border-t border-[#E7E3DB] dark:border-[#2B2924] flex items-center justify-between">
                    <span className="font-medium">Issue 04 · Calm Technology &amp; Craft</span>
                    <span className="font-heading text-[11px] uppercase tracking-[0.08em] font-semibold text-[#C87550]">
                      designthethought.com
                    </span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* 2. FEATURED ESSAY + DISPATCHES RAIL */}
        {featuredArticle && (
          <section className="py-16 border-b border-[#E7E3DB] dark:border-[#2B2924]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-end justify-between pb-4 mb-8 border-b border-[#E7E3DB] dark:border-[#2B2924]">
                <div>
                  <span className="font-heading text-xs uppercase tracking-[0.08em] text-[#C87550] font-semibold block mb-1">
                    Featured Spread
                  </span>
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#252522] dark:text-[#F2EFE9]">
                    Editor&apos;s Pick &amp; Dispatches
                  </h2>
                </div>
                <Link
                  href="/tech-articles"
                  className="font-heading text-sm font-semibold text-[#252522] dark:text-[#F2EFE9] hover:text-[#C87550] hidden sm:inline-flex items-center gap-1 transition-colors"
                >
                  All Tech Articles &rarr;
                </Link>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                {/* Lead Feature Story */}
                <article className="lg:col-span-7 group bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] hover:border-[#C87550] editorial-card flex flex-col justify-between overflow-hidden">
                  <div>
                    <Link
                      href={`/articles/${featuredArticle.slug}`}
                      className="block relative aspect-[16/9] w-full overflow-hidden border-b border-[#E7E3DB] dark:border-[#2B2924] bg-[#EEEAE2] dark:bg-[#24221E]"
                    >
                      <Image
                        src="/images/editorial/ai-frontier.jpg"
                        alt={featuredArticle.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 56vw"
                        className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                      />
                    </Link>

                    <div className="p-6 sm:p-8 pb-4">
                      <div className="flex flex-wrap items-center gap-2 font-heading text-xs uppercase tracking-[0.08em] text-[#5E5B54] dark:text-[#B5B1A8] mb-3">
                        <span className="text-[#C87550] font-semibold">{getTechSubcategory(featuredArticle).label}</span>
                        <span>·</span>
                        <span>{featuredArticle.publishedDate}</span>
                        <span>·</span>
                        <span>{featuredArticle.readTime}</span>
                      </div>
                      <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#252522] dark:text-[#F2EFE9] leading-snug mb-3 group-hover:text-[#C87550] transition-colors">
                        <Link href={`/articles/${featuredArticle.slug}`}>
                          {featuredArticle.title}
                        </Link>
                      </h3>
                      <p className="text-base text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.7]">
                        {featuredArticle.subtitle || featuredArticle.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 sm:px-8 py-4 border-t border-[#E7E3DB] dark:border-[#2B2924] flex items-center justify-between">
                    <span className="text-xs font-medium text-[#5E5B54] dark:text-[#B5B1A8]">
                      By {featuredArticle.author.name}
                    </span>
                    <Link
                      href={`/articles/${featuredArticle.slug}`}
                      className="font-heading text-sm font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>Read full essay</span>
                      <span>&rarr;</span>
                    </Link>
                  </div>
                </article>

                {/* Cross-Desk Dispatches Index */}
                <div className="lg:col-span-5 bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between pb-3 mb-2 border-b border-[#E7E3DB] dark:border-[#2B2924]">
                      <span className="font-heading text-xs uppercase tracking-[0.08em] font-semibold text-[#252522] dark:text-[#F2EFE9]">
                        Across the Three Desks
                      </span>
                      <span className="font-heading text-[11px] font-semibold text-[#C87550]">
                        Curated
                      </span>
                    </div>

                    <div className="divide-y divide-[#E7E3DB] dark:divide-[#2B2924]">
                      {editorDispatches.map((dispatch, idx) => (
                        <article key={dispatch.slug} className="group py-5 first:pt-4 last:pb-2">
                          <div className="flex items-start gap-4">
                            <span className="font-heading text-lg font-bold text-[#C87550]/80 leading-none pt-1 shrink-0">
                              0{idx + 1}
                            </span>
                            <div>
                              <div className="flex items-center gap-2 font-heading text-[11px] uppercase tracking-[0.08em] font-semibold text-[#5E5B54] dark:text-[#B5B1A8] mb-1.5">
                                <span className="text-[#C87550]">{getTechSubcategory(dispatch).label}</span>
                                <span>·</span>
                                <span>{dispatch.readTime}</span>
                              </div>
                              <h3 className="font-heading text-lg font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors leading-snug mb-1.5">
                                <Link href={`/articles/${dispatch.slug}`}>{dispatch.title}</Link>
                              </h3>
                              <p className="text-xs sm:text-sm text-[#5E5B54] dark:text-[#B5B1A8] leading-relaxed line-clamp-2">
                                {dispatch.subtitle || dispatch.excerpt}
                              </p>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-[#E7E3DB] dark:border-[#2B2924] flex items-center justify-between">
                    <span className="text-xs text-[#5E5B54] dark:text-[#B5B1A8]">
                      AI &amp; Tech · Startups · Design
                    </span>
                    <Link
                      href="/tech-articles#articles"
                      className="font-heading text-xs font-semibold text-[#252522] dark:text-[#F2EFE9] hover:text-[#C87550]"
                    >
                      View archive &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 3. AI HUB DISCOVERY BAND (High-Contrast Warm Ink Section) */}
        <section className="py-16 border-b border-[#E7E3DB] dark:border-[#2B2924] bg-[#1F1E1B] dark:bg-[#10100E] text-[#F8F7F3]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-5 mb-10 border-b border-[#3A3732]">
              <div>
                <span className="font-heading text-xs uppercase tracking-[0.08em] text-[#D88A66] font-semibold block mb-1">
                  AI Discovery &amp; Learning Space
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#F8F7F3]">
                  Inside the AI Hub
                </h2>
              </div>
              <Link
                href="/ai-hub"
                className="font-heading text-sm font-semibold text-[#F8F7F3] hover:text-[#D88A66] mt-3 sm:mt-0 transition-colors"
              >
                Open AI Hub &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Visual + Essential Primers */}
              <div className="lg:col-span-5 space-y-6">
                <div className="border border-[#3A3732] bg-[#282622] overflow-hidden">
                  <div className="relative h-52 w-full overflow-hidden">
                    <Image
                      src="/images/editorial/ai-editorial.jpg"
                      alt="Tactile warm paper sculpture illustrating machine intelligence"
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading text-xl font-semibold text-[#F8F7F3] mb-2">
                      Tools, Primers &amp; Applied Workflows
                    </h3>
                    <p className="text-sm text-[#C7C3BA] leading-[1.65] mb-5">
                      Explore curated tool benchmarks, plain-English explanations of LLMs, RAG, and AI agents, plus hands-on workflow guides.
                    </p>
                    <div className="flex flex-wrap gap-3 font-heading text-xs font-semibold">
                      <Link
                        href="/ai-hub/tools"
                        className="px-3.5 py-2 rounded-[4px] bg-[#C87550] text-white hover:bg-[#D88A66] transition-colors"
                      >
                        Tool Directory
                      </Link>
                      <Link
                        href="/ai-hub/basics"
                        className="px-3.5 py-2 rounded-[4px] border border-[#4A463F] text-[#F8F7F3] hover:border-[#D88A66] transition-colors"
                      >
                        AI Explained
                      </Link>
                      <Link
                        href="/ai-hub/guides"
                        className="px-3.5 py-2 rounded-[4px] border border-[#4A463F] text-[#F8F7F3] hover:border-[#D88A66] transition-colors"
                      >
                        Guides
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Essential AI Concepts */}
                <div className="border border-[#3A3732] bg-[#282622] p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-heading text-[11px] uppercase tracking-[0.08em] font-semibold text-[#D88A66]">
                      Essential Primers
                    </span>
                    <Link href="/ai-hub/basics" className="font-heading text-xs font-semibold text-[#C7C3BA] hover:text-[#F8F7F3]">
                      All {aiBasics.length} topics &rarr;
                    </Link>
                  </div>
                  <div className="divide-y divide-[#3A3732]">
                    {featuredBasics.map((topic) => (
                      <Link
                        key={topic.slug}
                        href={`/ai-hub/basics/${topic.slug}`}
                        className="group block py-3 first:pt-0 last:pb-0"
                      >
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="font-heading text-sm font-semibold text-[#F8F7F3] group-hover:text-[#D88A66] transition-colors">
                            {topic.title}
                          </span>
                          <span className="text-[11px] font-medium text-[#A6A299] shrink-0">
                            {topic.readTime}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {/* 4 Curated AI Tools */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {featuredTools.map((tool) => (
                  <article
                    key={tool.slug}
                    className="group bg-[#282622] border border-[#3A3732] p-6 hover:border-[#D88A66] editorial-card flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="font-heading text-[11px] uppercase tracking-[0.08em] text-[#D88A66] font-semibold">
                          {tool.category}
                        </span>
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded-[3px] bg-[#1F1E1B] border border-[#3A3732] text-[#C7C3BA]">
                          {tool.pricing}
                        </span>
                      </div>
                      <h3 className="font-heading text-xl font-semibold text-[#F8F7F3] group-hover:text-[#D88A66] transition-colors mb-2">
                        <Link href={`/ai-hub/tools/${tool.slug}`}>{tool.name}</Link>
                      </h3>
                      <p className="text-sm text-[#C7C3BA] leading-[1.65] mb-4">
                        {tool.description}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-[#3A3732] flex items-center justify-between">
                      <span className="text-xs font-medium text-[#A6A299] truncate max-w-[160px]">
                        {tool.bestFor.split(",")[0]}
                      </span>
                      <Link
                        href={`/ai-hub/tools/${tool.slug}`}
                        className="font-heading text-xs font-semibold text-[#F8F7F3] group-hover:text-[#D88A66] transition-colors"
                      >
                        Read review &rarr;
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. TECH ARTICLES THREE-DESK PREVIEW */}
        <section className="py-16 border-b border-[#E7E3DB] dark:border-[#2B2924] bg-[#FFFFFF] dark:bg-[#1B1A17]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-5 mb-10 border-b border-[#E7E3DB] dark:border-[#2B2924]">
              <div>
                <span className="font-heading text-xs uppercase tracking-[0.08em] text-[#C87550] font-semibold block mb-1">
                  Editorial Publication Desks
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#252522] dark:text-[#F2EFE9]">
                  Inside Tech Articles
                </h2>
              </div>
              <Link
                href="/tech-articles"
                className="font-heading text-sm font-semibold text-[#252522] dark:text-[#F2EFE9] hover:text-[#C87550] mt-3 sm:mt-0 transition-colors"
              >
                Explore all {editorialArticles.length} Tech Articles &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {TECH_ARTICLE_SUBCATEGORIES.map((cat) => {
                const visual = CATEGORY_VISUALS[cat.id];
                const catArticles = getArticlesByTechSubcategory(cat.id);
                const previewPicks = catArticles.slice(0, 2);

                return (
                  <article
                    key={cat.id}
                    className="group bg-[#F8F7F3] dark:bg-[#141412] border border-[#E7E3DB] dark:border-[#2B2924] overflow-hidden hover:border-[#C87550] editorial-card flex flex-col justify-between"
                  >
                    <div>
                      <Link
                        href={`/tech-articles?category=${cat.id}#articles`}
                        className="block relative aspect-[16/10] w-full bg-[#EEEAE2] dark:bg-[#24221E] overflow-hidden border-b border-[#E7E3DB] dark:border-[#2B2924]"
                      >
                        <Image
                          src={visual.image}
                          alt={visual.alt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 33vw"
                          className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                        />
                      </Link>

                      <div className="p-6 pb-4">
                        <div className="flex items-center justify-between font-heading text-[11px] uppercase tracking-[0.08em] font-medium text-[#5E5B54] dark:text-[#B5B1A8] mb-2.5">
                          <span className="text-[#C87550] font-semibold">{cat.eyebrow}</span>
                          <span className="px-2 py-0.5 rounded-[3px] bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] font-semibold">
                            {catArticles.length} Articles
                          </span>
                        </div>

                        <h3 className="font-heading text-2xl font-bold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors mb-2 leading-snug">
                          <Link href={`/tech-articles?category=${cat.id}#articles`}>
                            {cat.label}
                          </Link>
                        </h3>

                        <p className="text-sm text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.65] mb-5">
                          {cat.description}
                        </p>

                        <ul className="space-y-2.5 pt-3 border-t border-[#E7E3DB] dark:border-[#2B2924] text-xs font-medium text-[#252522]/90 dark:text-[#F2EFE9]/90">
                          {previewPicks.map((art) => (
                            <li key={art.slug} className="truncate">
                              <Link
                                href={`/articles/${art.slug}`}
                                className="hover:text-[#C87550] transition-colors"
                              >
                                &rarr; {art.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="px-6 py-4 bg-[#FFFFFF] dark:bg-[#1B1A17] border-t border-[#E7E3DB] dark:border-[#2B2924] flex items-center justify-between text-xs">
                      <span className="font-medium text-[#5E5B54] dark:text-[#B5B1A8]">
                        {catArticles.length} Published
                      </span>
                      <Link
                        href={`/tech-articles?category=${cat.id}#articles`}
                        className="font-heading font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors"
                      >
                        Browse {cat.label} &rarr;
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. MY JOURNEY STORYTELLING PREVIEW */}
        <section className="py-16 border-b border-[#E7E3DB] dark:border-[#2B2924] bg-[#EEEAE2]/65 dark:bg-[#161513]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-5 mb-10 border-b border-[#E7E3DB] dark:border-[#2B2924]">
              <div>
                <span className="font-heading text-xs uppercase tracking-[0.08em] text-[#C87550] font-semibold block mb-1">
                  Personal &amp; Technical Build Notes
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#252522] dark:text-[#F2EFE9]">
                  My Journey
                </h2>
              </div>
              <Link
                href="/my-journey"
                className="font-heading text-sm font-semibold text-[#252522] dark:text-[#F2EFE9] hover:text-[#C87550] mt-3 sm:mt-0 transition-colors"
              >
                Read the full story &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 border border-[#E7E3DB] dark:border-[#2B2924] bg-[#FFFFFF] dark:bg-[#1B1A17] overflow-hidden">
                <div className="relative h-60 w-full overflow-hidden">
                  <Image
                    src="/images/editorial/journey-journal.jpg"
                    alt="Open linen field notebook with fountain pen and architectural ruler"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <blockquote className="pl-4 border-l-2 border-[#C87550] font-heading text-lg font-semibold text-[#252522] dark:text-[#F2EFE9] leading-snug mb-3">
                    &ldquo;Honest logs beat polished retrospectives. Every real build leaves clues worth sharing.&rdquo;
                  </blockquote>
                  <p className="text-sm text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.65] mb-4">
                    Reflections from testing AI developer tools daily, architecting this platform, and learning directly from what broke or worked slowly.
                  </p>
                  <Link
                    href="/my-journey"
                    className="font-heading text-xs font-semibold text-[#C87550] hover:underline inline-flex items-center gap-1"
                  >
                    Explore timeline &amp; logs &rarr;
                  </Link>
                </div>
              </div>

              {/* Numbered Field-Note Timeline */}
              <div className="lg:col-span-7 bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] divide-y divide-[#E7E3DB] dark:divide-[#2B2924]">
                {journeyEntries.map((entry, idx) => (
                  <article
                    key={entry.slug}
                    className="group p-6 hover:bg-[#F8F7F3] dark:hover:bg-[#141412] transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <span className="font-heading text-sm font-bold px-2.5 py-1 rounded-[3px] bg-[#EEEAE2] dark:bg-[#24221E] text-[#C87550] shrink-0">
                        0{idx + 1}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center justify-between gap-2 font-heading text-[11px] uppercase tracking-[0.08em] font-medium text-[#5E5B54] dark:text-[#B5B1A8] mb-1.5">
                          <span className="text-[#C87550] font-semibold">
                            {entry.track} · {entry.theme}
                          </span>
                          <span>
                            {entry.date} · {entry.readTime}
                          </span>
                        </div>
                        <h3 className="font-heading text-lg sm:text-xl font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors mb-1.5 leading-snug">
                          <Link href={`/my-journey/${entry.slug}`}>{entry.title}</Link>
                        </h3>
                        <p className="text-sm text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.65] line-clamp-2 mb-3">
                          {entry.subtitle}
                        </p>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap gap-1.5">
                            {entry.toolsUsed.slice(0, 3).map((tool) => (
                              <span
                                key={tool}
                                className="text-[11px] font-medium px-2 py-0.5 rounded-[3px] bg-[#F8F7F3] dark:bg-[#141412] border border-[#E7E3DB] dark:border-[#2B2924] text-[#5E5B54] dark:text-[#B5B1A8]"
                              >
                                {tool}
                              </span>
                            ))}
                          </div>
                          <Link
                            href={`/my-journey/${entry.slug}`}
                            className="font-heading text-xs font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550]"
                          >
                            Read note &rarr;
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. LATEST ARTICLES */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-5 mb-10 border-b border-[#E7E3DB] dark:border-[#2B2924]">
              <div>
                <span className="font-heading text-xs uppercase tracking-[0.08em] text-[#C87550] font-semibold block mb-1">
                  Editorial Archive
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#252522] dark:text-[#F2EFE9]">
                  Latest Articles
                </h2>
              </div>
              <Link
                href="/tech-articles#articles"
                className="font-heading text-sm font-semibold text-[#252522] dark:text-[#F2EFE9] hover:text-[#C87550] mt-3 sm:mt-0 transition-colors"
              >
                Browse all {editorialArticles.length} articles &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {latestArticles.map((article) => (
                <article
                  key={article.slug}
                  className="group bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] p-6 hover:border-[#C87550] editorial-card flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between font-heading text-[11px] uppercase tracking-[0.08em] font-medium text-[#5E5B54] dark:text-[#B5B1A8] mb-3">
                      <span className="px-2 py-0.5 rounded-[3px] bg-[#EEEAE2] dark:bg-[#24221E] text-[#C87550] font-semibold">
                        {getTechSubcategory(article).label}
                      </span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="font-heading text-lg font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors mb-2 leading-snug">
                      <Link href={`/articles/${article.slug}`}>{article.title}</Link>
                    </h3>
                    <p className="text-sm text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.65] line-clamp-3">
                      {article.subtitle || article.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-[#E7E3DB] dark:border-[#2B2924] flex items-center justify-between text-xs">
                    <span className="font-medium text-[#5E5B54] dark:text-[#B5B1A8]">
                      {article.publishedDate}
                    </span>
                    <Link
                      href={`/articles/${article.slug}`}
                      className="font-heading font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors"
                    >
                      Read article &rarr;
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <NewsletterSignup />
      </main>

      <Footer />
    </div>
  );
}
