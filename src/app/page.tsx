import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import { aiTools } from "@/data/aiTools";
import { aiBasics } from "@/data/aiBasics";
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

  const latestArticles = [
    ...editorialArticles.filter((a) => a.categorySlug === "ai-tech" && a.slug !== featuredArticle?.slug).slice(0, 2),
    ...editorialArticles.filter((a) => a.categorySlug === "startups-biz").slice(0, 2),
    ...editorialArticles.filter((a) => a.categorySlug === "design-growth").slice(0, 2),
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
        <section className="pt-12 sm:pt-16 pb-16 border-b border-[#E7E3DB] dark:border-[#2B2924] bg-[#FFFFFF] dark:bg-[#1B1A17]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <p className="font-heading text-xs uppercase tracking-[0.1em] text-[#C87550] font-semibold mb-4">
                  Editorial Publication · AI, Technology &amp; Ideas
                </p>
                <h1 className="font-heading text-[42px] sm:text-[54px] lg:text-[62px] font-bold tracking-[-0.025em] text-[#252522] dark:text-[#F2EFE9] leading-[1.08] mb-6">
                  Stay Curious.
                  <br />
                  Discover More.
                </h1>
                <p className="text-base sm:text-lg text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.7] max-w-2xl mb-8">
                  Explore technology, understand artificial intelligence and discover ideas that inspire you to think differently.
                </p>
                <div className="flex flex-wrap items-center gap-3.5">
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
              </div>

              <div className="lg:col-span-5">
                <figure className="border border-[#E7E3DB] dark:border-[#2B2924] bg-[#EEEAE2] dark:bg-[#24221E] overflow-hidden">
                  <div className="relative h-72 sm:h-88 w-full">
                    <Image
                      src="/images/editorial/hero-editorial.jpg"
                      alt="Architectural sunlit minimalist desk with notebook, coffee cup, and pen"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="px-4 py-2.5 text-xs text-[#77746D] dark:text-[#A6A299] bg-[#F8F7F3] dark:bg-[#141412] border-t border-[#E7E3DB] dark:border-[#2B2924] flex items-center justify-between">
                    <span>Issue 04 · Calm Technology &amp; Craft</span>
                    <span className="font-heading text-[11px] uppercase tracking-[0.08em] text-[#C87550]">
                      designthethought.com
                    </span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* 2. FEATURED EDITORIAL SPREAD */}
        {featuredArticle && (
          <section className="py-16 border-b border-[#E7E3DB] dark:border-[#2B2924]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-end justify-between pb-4 mb-8 border-b border-[#E7E3DB] dark:border-[#2B2924]">
                <div>
                  <span className="font-heading text-xs uppercase tracking-[0.08em] text-[#C87550] font-semibold block mb-1">
                    Featured Essay
                  </span>
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#252522] dark:text-[#F2EFE9]">
                    Editor&apos;s Pick
                  </h2>
                </div>
                <span className="font-heading text-xs font-medium text-[#5E5B54] dark:text-[#B5B1A8] hidden sm:inline">
                  {featuredArticle.publishedDate} · {featuredArticle.readTime}
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] p-6 sm:p-8 items-center">
                <div className="lg:col-span-6">
                  <Link
                    href={`/articles/${featuredArticle.slug}`}
                    className="block relative h-64 sm:h-80 w-full overflow-hidden border border-[#E7E3DB] dark:border-[#2B2924] bg-[#EEEAE2] dark:bg-[#24221E]"
                  >
                    <Image
                      src="/images/editorial/ai-frontier.jpg"
                      alt={featuredArticle.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover hover:scale-[1.02] transition-transform duration-500"
                    />
                  </Link>
                </div>

                <div className="lg:col-span-6 flex flex-col justify-between">
                  <div>
                    <p className="font-heading text-xs uppercase tracking-[0.08em] text-[#C87550] font-semibold mb-3">
                      {getTechSubcategory(featuredArticle).label} · {featuredArticle.readTime}
                    </p>
                    <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#252522] dark:text-[#F2EFE9] leading-snug mb-4">
                      <Link
                        href={`/articles/${featuredArticle.slug}`}
                        className="hover:text-[#C87550] transition-colors"
                      >
                        {featuredArticle.title}
                      </Link>
                    </h3>
                    <p className="text-base text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.7] mb-6">
                      {featuredArticle.subtitle || featuredArticle.excerpt}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#E7E3DB] dark:border-[#2B2924] flex items-center justify-between">
                    <span className="text-xs font-medium text-[#5E5B54] dark:text-[#B5B1A8]">
                      By {featuredArticle.author.name}
                    </span>
                    <Link
                      href={`/articles/${featuredArticle.slug}`}
                      className="font-heading text-sm font-semibold text-[#252522] dark:text-[#F2EFE9] hover:text-[#C87550] inline-flex items-center gap-1.5"
                    >
                      <span>Read full essay</span>
                      <span>&rarr;</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 3. AI HUB PREVIEW */}
        <section className="py-16 border-b border-[#E7E3DB] dark:border-[#2B2924] bg-[#FFFFFF] dark:bg-[#1B1A17]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-5 mb-10 border-b border-[#E7E3DB] dark:border-[#2B2924]">
              <div>
                <span className="font-heading text-xs uppercase tracking-[0.08em] text-[#C87550] font-semibold block mb-1">
                  Artificial Intelligence
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#252522] dark:text-[#F2EFE9]">
                  Inside the AI Hub
                </h2>
              </div>
              <Link
                href="/ai-hub"
                className="font-heading text-sm font-semibold text-[#252522] dark:text-[#F2EFE9] hover:text-[#C87550] mt-3 sm:mt-0"
              >
                Open AI Hub &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Visual + Quick Guides */}
              <div className="lg:col-span-5 space-y-6">
                <div className="border border-[#E7E3DB] dark:border-[#2B2924] bg-[#F8F7F3] dark:bg-[#141412] overflow-hidden">
                  <div className="relative h-56 w-full">
                    <Image
                      src="/images/editorial/ai-editorial.jpg"
                      alt="Tactile warm paper sculpture illustrating machine intelligence"
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading text-xl font-semibold text-[#252522] dark:text-[#F2EFE9] mb-2">
                      Plain-English AI Explanations &amp; Real Tools
                    </h3>
                    <p className="text-sm text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.65] mb-4">
                      Practical tool reviews, core concepts like LLMs, RAG, and AI agents explained without hype, plus step-by-step prompting guides.
                    </p>
                    <div className="flex flex-wrap gap-4 font-heading text-xs font-semibold">
                      <Link href="/ai-hub/basics" className="text-[#C87550] hover:underline">
                        AI Explained &rarr;
                      </Link>
                      <Link href="/ai-hub/guides" className="text-[#252522] dark:text-[#F2EFE9] hover:text-[#C87550]">
                        Workflow Guides &rarr;
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Essential AI Concepts */}
                <div className="border border-[#E7E3DB] dark:border-[#2B2924] bg-[#F8F7F3] dark:bg-[#141412] p-6">
                  <span className="font-heading text-[11px] uppercase tracking-[0.08em] font-semibold text-[#5E5B54] dark:text-[#B5B1A8] block mb-3">
                    Essential Primers
                  </span>
                  <div className="divide-y divide-[#E7E3DB] dark:divide-[#2B2924]">
                    {featuredBasics.map((topic) => (
                      <Link
                        key={topic.slug}
                        href={`/ai-hub/basics/${topic.slug}`}
                        className="group block py-3 first:pt-0 last:pb-0"
                      >
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="font-heading text-sm font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors">
                            {topic.title}
                          </span>
                          <span className="text-[11px] font-medium text-[#5E5B54] dark:text-[#B5B1A8] shrink-0">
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
                    className="group bg-[#F8F7F3] dark:bg-[#141412] border border-[#E7E3DB] dark:border-[#2B2924] p-6 hover:border-[#C87550] transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="font-heading text-[11px] uppercase tracking-[0.08em] text-[#C87550] font-semibold">
                          {tool.category}
                        </span>
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded-[3px] bg-[#EEEAE2] dark:bg-[#24221E] text-[#5E5B54] dark:text-[#B5B1A8]">
                          {tool.pricing}
                        </span>
                      </div>
                      <h3 className="font-heading text-xl font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors mb-2">
                        <Link href={`/ai-hub/tools/${tool.slug}`}>{tool.name}</Link>
                      </h3>
                      <p className="text-sm text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.65] mb-4">
                        {tool.description}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-[#E7E3DB] dark:border-[#2B2924] flex items-center justify-between">
                      <span className="text-xs font-medium text-[#5E5B54] dark:text-[#B5B1A8] truncate max-w-[160px]">
                        {tool.bestFor.split(",")[0]}
                      </span>
                      <Link
                        href={`/ai-hub/tools/${tool.slug}`}
                        className="font-heading text-xs font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550]"
                      >
                        Review &rarr;
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. TECH ARTICLES PREVIEW */}
        <section className="py-16 border-b border-[#E7E3DB] dark:border-[#2B2924]">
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
                className="font-heading text-sm font-semibold text-[#252522] dark:text-[#F2EFE9] hover:text-[#C87550] mt-3 sm:mt-0"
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
                    className="group bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] overflow-hidden hover:border-[#C87550] transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <Link
                        href={`/tech-articles?category=${cat.id}#articles`}
                        className="block relative h-44 w-full bg-[#EEEAE2] dark:bg-[#24221E] overflow-hidden border-b border-[#E7E3DB] dark:border-[#2B2924]"
                      >
                        <Image
                          src={visual.image}
                          alt={visual.alt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 33vw"
                          className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                        />
                      </Link>

                      <div className="p-6 pb-4">
                        <div className="flex items-center justify-between font-heading text-[11px] uppercase tracking-[0.08em] font-medium text-[#5E5B54] dark:text-[#B5B1A8] mb-2.5">
                          <span className="text-[#C87550] font-semibold">{cat.eyebrow}</span>
                          <span>{catArticles.length} Articles</span>
                        </div>

                        <h3 className="font-heading text-2xl font-bold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors mb-2 leading-snug">
                          <Link href={`/tech-articles?category=${cat.id}#articles`}>
                            {cat.label}
                          </Link>
                        </h3>

                        <p className="text-sm text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.65] mb-5">
                          {cat.description}
                        </p>

                        <ul className="space-y-2 pt-3 border-t border-[#E7E3DB] dark:border-[#2B2924] text-xs font-medium text-[#252522]/90 dark:text-[#F2EFE9]/90">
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

                    <div className="px-6 py-4 border-t border-[#E7E3DB] dark:border-[#2B2924] flex items-center justify-between text-xs">
                      <span className="font-medium text-[#5E5B54] dark:text-[#B5B1A8]">
                        {catArticles.length} Published
                      </span>
                      <Link
                        href={`/tech-articles?category=${cat.id}#articles`}
                        className="font-heading font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550]"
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

        {/* 5. MY JOURNEY PREVIEW */}
        <section className="py-16 border-b border-[#E7E3DB] dark:border-[#2B2924] bg-[#FFFFFF] dark:bg-[#1B1A17]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-5 mb-10 border-b border-[#E7E3DB] dark:border-[#2B2924]">
              <div>
                <span className="font-heading text-xs uppercase tracking-[0.08em] text-[#C87550] font-semibold block mb-1">
                  Personal &amp; Technical Notes
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#252522] dark:text-[#F2EFE9]">
                  My Journey
                </h2>
              </div>
              <Link
                href="/my-journey"
                className="font-heading text-sm font-semibold text-[#252522] dark:text-[#F2EFE9] hover:text-[#C87550] mt-3 sm:mt-0"
              >
                Read all notes &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 border border-[#E7E3DB] dark:border-[#2B2924] bg-[#F8F7F3] dark:bg-[#141412] overflow-hidden">
                <div className="relative h-60 w-full">
                  <Image
                    src="/images/editorial/journey-journal.jpg"
                    alt="Open linen field notebook with fountain pen and architectural ruler"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl font-semibold text-[#252522] dark:text-[#F2EFE9] mb-2">
                    Reflections, Experiments &amp; Real Build Logs
                  </h3>
                  <p className="text-sm text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.65]">
                    Honest records of what happened when testing AI workflows, writing software, shipping Contentian, and learning from imperfect results.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {journeyEntries.map((entry) => (
                  <article
                    key={entry.slug}
                    className="group bg-[#F8F7F3] dark:bg-[#141412] border border-[#E7E3DB] dark:border-[#2B2924] p-6 hover:border-[#C87550] transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 font-heading text-[11px] uppercase tracking-[0.08em] font-medium text-[#5E5B54] dark:text-[#B5B1A8] mb-2.5">
                        <span className="text-[#C87550] font-semibold">{entry.theme}</span>
                        <span>{entry.readTime}</span>
                      </div>
                      <h3 className="font-heading text-lg font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors mb-2 leading-snug">
                        <Link href={`/my-journey/${entry.slug}`}>{entry.title}</Link>
                      </h3>
                      <p className="text-sm text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.65] line-clamp-3">
                        {entry.subtitle}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#E7E3DB] dark:border-[#2B2924] flex items-center justify-between text-xs">
                      <span className="font-medium text-[#5E5B54] dark:text-[#B5B1A8]">{entry.date}</span>
                      <Link
                        href={`/my-journey/${entry.slug}`}
                        className="font-heading font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550]"
                      >
                        Read note &rarr;
                      </Link>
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
                className="font-heading text-sm font-semibold text-[#252522] dark:text-[#F2EFE9] hover:text-[#C87550] mt-3 sm:mt-0"
              >
                Browse all {editorialArticles.length} articles &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {latestArticles.map((article) => (
                <article
                  key={article.slug}
                  className="group bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] p-6 hover:border-[#C87550] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between font-heading text-[11px] uppercase tracking-[0.08em] font-medium text-[#5E5B54] dark:text-[#B5B1A8] mb-3">
                      <span className="text-[#C87550] font-semibold">{getTechSubcategory(article).label}</span>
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
                      className="font-heading font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550]"
                    >
                      Read article &rarr;
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
