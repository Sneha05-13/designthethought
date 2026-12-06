import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HomeAIExplorer from "@/components/home/HomeAIExplorer";
import NewsletterSignup from "@/components/editorial/NewsletterSignup";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import { aiTools } from "@/data/aiTools";
import { aiBasics } from "@/data/aiBasics";
import { guides } from "@/data/guides";
import { aiExperiences } from "@/data/aiExperiences";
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

export default function HomePage() {
  const leadFeatured =
    editorialArticles.find(
      (a) => a.slug === "how-do-large-language-models-generate-responses"
    ) || editorialArticles[0];

  const supportingFeatured = [
    editorialArticles.find((a) => a.categorySlug === "ai-tech" && a.slug !== leadFeatured?.slug),
    editorialArticles.find((a) => a.categorySlug === "startups-biz"),
    editorialArticles.find((a) => a.categorySlug === "design-growth"),
    editorialArticles.filter((a) => a.categorySlug === "startups-biz")[1],
  ].filter((a): a is NonNullable<typeof a> => Boolean(a));

  const breadcrumbsSchema = buildBreadcrumbSchema(
    [{ name: "Home", url: "/" }],
    siteConfig.url
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F3] dark:bg-[#141412] text-[#252522] dark:text-[#F8F7F3] transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />

      <main className="flex-1">
        {/* 1. TEXT-FIRST EDITORIAL HERO (Asymmetrical Headline + Typographic Edition Index) */}
        <section className="pt-12 sm:pt-16 lg:pt-20 pb-16 lg:pb-20 border-b border-[#E7E3DB] dark:border-[#2C2B26] bg-[#F8F7F3] dark:bg-[#141412]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-start">
              {/* Left Asymmetrical Hero Typography */}
              <div className="lg:col-span-8 editorial-enter">
                <div className="flex items-center gap-3 mb-6">
                  <span className="w-8 h-[2px] bg-[#C87550]" />
                  <span className="font-heading text-xs uppercase tracking-[0.14em] font-bold text-[#C87550]">
                    Independent Editorial Publication · Issue 04
                  </span>
                </div>

                <h1 className="font-heading text-[44px] sm:text-[58px] lg:text-[72px] font-extrabold tracking-[-0.035em] text-[#252522] dark:text-[#F8F7F3] leading-[1.03] mb-7">
                  Stay Curious.
                  <br />
                  Think Clearly.
                  <br />
                  <span className="text-[#C87550]">Discover More.</span>
                </h1>

                <p className="text-base sm:text-[17px] text-[#77746D] dark:text-[#A6A39B] leading-[1.72] max-w-2xl mb-9">
                  Plain-English explorations of artificial intelligence, deeply researched essays across technology, startups, and design, and honest field notes from turning ideas into working software.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href="/ai-hub"
                    className="px-6 py-3.5 bg-[#252522] dark:bg-[#F8F7F3] text-[#F8F7F3] dark:text-[#252522] font-heading text-xs uppercase tracking-[0.12em] font-bold hover:bg-[#C87550] dark:hover:bg-[#C87550] dark:hover:text-white transition-colors inline-flex items-center gap-2"
                  >
                    <span>Explore AI Hub</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/tech-articles"
                    className="px-6 py-3.5 border border-[#252522] dark:border-[#5C5A52] bg-[#FFFFFF] dark:bg-[#1B1B18] font-heading text-xs uppercase tracking-[0.12em] font-bold text-[#252522] dark:text-[#F8F7F3] hover:border-[#C87550] hover:text-[#C87550] transition-colors"
                  >
                    Read Tech Articles
                  </Link>
                </div>
              </div>

              {/* Right Typographic Accent: Curated Edition Index */}
              <aside className="lg:col-span-4 border-l-2 border-[#C87550] pl-6 py-1 bg-[#FFFFFF] dark:bg-[#1B1B18] p-6 border-t border-r border-b border-[#E7E3DB] dark:border-[#2C2B26]">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E7E3DB] dark:border-[#2C2B26]">
                  <span className="font-heading text-xs uppercase tracking-[0.12em] font-bold text-[#252522] dark:text-[#F8F7F3]">
                    Inside This Edition
                  </span>
                  <span className="font-heading text-xs font-bold text-[#85866A]">
                    Index
                  </span>
                </div>

                <div className="divide-y divide-[#E7E3DB] dark:divide-[#2C2B26]">
                  <Link
                    href="/tech-articles"
                    className="group py-3.5 first:pt-0 flex items-baseline justify-between gap-4"
                  >
                    <div>
                      <span className="font-heading text-[11px] uppercase tracking-[0.1em] font-bold text-[#C87550] block">
                        01 · Essays
                      </span>
                      <span className="font-heading text-base font-bold text-[#252522] dark:text-[#F8F7F3] group-hover:text-[#C87550] group-hover:underline underline-offset-4 transition-colors">
                        Tech Articles Archive
                      </span>
                    </div>
                    <span className="font-heading text-xs font-semibold text-[#77746D] shrink-0">
                      {editorialArticles.length} Published
                    </span>
                  </Link>

                  <Link
                    href="/ai-hub"
                    className="group py-3.5 flex items-baseline justify-between gap-4"
                  >
                    <div>
                      <span className="font-heading text-[11px] uppercase tracking-[0.1em] font-bold text-[#C87550] block">
                        02 · Directory
                      </span>
                      <span className="font-heading text-base font-bold text-[#252522] dark:text-[#F8F7F3] group-hover:text-[#C87550] group-hover:underline underline-offset-4 transition-colors">
                        AI Hub &amp; Tool Reviews
                      </span>
                    </div>
                    <span className="font-heading text-xs font-semibold text-[#77746D] shrink-0">
                      {aiTools.length} Tools
                    </span>
                  </Link>

                  <Link
                    href="/ai-hub/basics"
                    className="group py-3.5 flex items-baseline justify-between gap-4"
                  >
                    <div>
                      <span className="font-heading text-[11px] uppercase tracking-[0.1em] font-bold text-[#C87550] block">
                        03 · Primers
                      </span>
                      <span className="font-heading text-base font-bold text-[#252522] dark:text-[#F8F7F3] group-hover:text-[#C87550] group-hover:underline underline-offset-4 transition-colors">
                        AI Explained Simply
                      </span>
                    </div>
                    <span className="font-heading text-xs font-semibold text-[#77746D] shrink-0">
                      {aiBasics.length} Guides
                    </span>
                  </Link>

                  <Link
                    href="/my-journey"
                    className="group py-3.5 last:pb-0 flex items-baseline justify-between gap-4"
                  >
                    <div>
                      <span className="font-heading text-[11px] uppercase tracking-[0.1em] font-bold text-[#C87550] block">
                        04 · Journal
                      </span>
                      <span className="font-heading text-base font-bold text-[#252522] dark:text-[#F8F7F3] group-hover:text-[#C87550] group-hover:underline underline-offset-4 transition-colors">
                        My Journey Notes
                      </span>
                    </div>
                    <span className="font-heading text-xs font-semibold text-[#77746D] shrink-0">
                      {journeyEntries.length} Logs
                    </span>
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* 2. FEATURED ARTICLES (Lead Story + Numbered Supporting Index) */}
        {leadFeatured && (
          <section className="py-16 sm:py-20 bg-[#FFFFFF] dark:bg-[#1B1B18] border-b border-[#E7E3DB] dark:border-[#2C2B26]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-4 mb-10 border-b-2 border-[#252522] dark:border-[#3A3934]">
                <div>
                  <span className="font-heading text-xs uppercase tracking-[0.12em] font-bold text-[#C87550] block mb-1">
                    Featured Writing
                  </span>
                  <h2 className="font-heading text-[28px] sm:text-[36px] font-extrabold text-[#252522] dark:text-[#F8F7F3] leading-tight">
                    Editor&apos;s Pick &amp; Selected Reads
                  </h2>
                </div>
                <Link
                  href="/tech-articles"
                  className="font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#252522] dark:text-[#F8F7F3] hover:text-[#C87550] mt-3 sm:mt-0 inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>View all {editorialArticles.length} articles</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                {/* Lead Story Column */}
                <article className="lg:col-span-7 bg-[#F8F7F3] dark:bg-[#141412] border border-[#E7E3DB] dark:border-[#2C2B26] border-t-4 border-t-[#C87550] p-7 sm:p-10 group">
                  <div className="flex flex-wrap items-center gap-2.5 font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#77746D] dark:text-[#A6A39B] mb-4">
                    <span className="text-[#C87550]">
                      {getTechSubcategory(leadFeatured).label}
                    </span>
                    <span>·</span>
                    <span>{leadFeatured.publishedDate}</span>
                    <span>·</span>
                    <span>{leadFeatured.readTime}</span>
                  </div>

                  <h3 className="font-heading text-[28px] sm:text-[34px] font-extrabold text-[#252522] dark:text-[#F8F7F3] leading-[1.14] mb-4 group-hover:text-[#C87550] transition-colors">
                    <Link href={`/articles/${leadFeatured.slug}`}>
                      {leadFeatured.title}
                    </Link>
                  </h3>

                  <p className="text-base sm:text-[17px] text-[#77746D] dark:text-[#A6A39B] leading-[1.72] mb-6">
                    {leadFeatured.subtitle || leadFeatured.excerpt}
                  </p>

                  {leadFeatured.sections[0]?.body[0] && (
                    <blockquote className="pl-5 border-l-2 border-[#85866A] text-sm sm:text-[15px] text-[#252522]/90 dark:text-[#F8F7F3]/90 leading-[1.7] mb-7 line-clamp-3">
                      {leadFeatured.sections[0].body[0]}
                    </blockquote>
                  )}

                  <div className="pt-5 border-t border-[#E7E3DB] dark:border-[#2C2B26] flex items-center justify-between text-[13px]">
                    <span className="font-heading font-semibold text-[#77746D] dark:text-[#A6A39B]">
                      By {leadFeatured.author.name}
                    </span>
                    <Link
                      href={`/articles/${leadFeatured.slug}`}
                      className="font-heading font-bold text-[#252522] dark:text-[#F8F7F3] group-hover:text-[#C87550] underline underline-offset-4 decoration-[#E7E3DB] group-hover:decoration-[#C87550] inline-flex items-center gap-1 transition-colors"
                    >
                      <span>Read full essay</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </article>

                {/* Supporting Numbered List */}
                <div className="lg:col-span-5 border-t border-[#252522] dark:border-[#3A3934] divide-y divide-[#E7E3DB] dark:divide-[#2C2B26]">
                  {supportingFeatured.map((article, idx) => (
                    <article key={article.slug} className="group py-6 first:pt-5 last:pb-0">
                      <div className="flex items-start gap-4">
                        <span className="font-heading text-xl font-extrabold text-[#C87550]/85 leading-none pt-0.5 shrink-0">
                          0{idx + 1}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2 font-heading text-xs uppercase tracking-[0.08em] font-bold text-[#85866A] mb-1.5">
                            <span className="text-[#C87550]">
                              {getTechSubcategory(article).label}
                            </span>
                            <span>·</span>
                            <span>{article.publishedDate}</span>
                          </div>

                          <h3 className="font-heading text-[19px] sm:text-[21px] font-bold text-[#252522] dark:text-[#F8F7F3] group-hover:text-[#C87550] group-hover:underline underline-offset-4 transition-colors leading-snug mb-2">
                            <Link href={`/articles/${article.slug}`}>{article.title}</Link>
                          </h3>

                          <p className="text-[15px] text-[#77746D] dark:text-[#A6A39B] leading-[1.65] line-clamp-2">
                            {article.subtitle || article.excerpt}
                          </p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 3. EXPLORE TOPICS (Pure Typographic Three-Desk Spread) */}
        <section className="py-16 sm:py-20 bg-[#F8F7F3] dark:bg-[#141412] border-b border-[#E7E3DB] dark:border-[#2C2B26]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-4 mb-10 border-b border-[#E7E3DB] dark:border-[#2C2B26]">
              <div>
                <span className="font-heading text-xs uppercase tracking-[0.12em] font-bold text-[#85866A] block mb-1">
                  Explore Topics
                </span>
                <h2 className="font-heading text-[28px] sm:text-[36px] font-extrabold text-[#252522] dark:text-[#F8F7F3]">
                  Three Editorial Desks
                </h2>
              </div>
              <Link
                href="/tech-articles#articles"
                className="font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#252522] dark:text-[#F8F7F3] hover:text-[#C87550] mt-3 sm:mt-0 transition-colors"
              >
                Explore all desks &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {TECH_ARTICLE_SUBCATEGORIES.map((cat, idx) => {
                const catArticles = getArticlesByTechSubcategory(cat.id);
                const picks = catArticles.slice(0, 2);

                return (
                  <div
                    key={cat.id}
                    className="group border-t-2 border-t-[#252522] dark:border-t-[#C87550] bg-[#FFFFFF] dark:bg-[#1B1B18] border-x border-b border-[#E7E3DB] dark:border-[#2C2B26] p-7 hover:border-t-[#C87550] transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-3 mb-4">
                        <span className="font-heading text-3xl font-extrabold text-[#C87550]">
                          0{idx + 1}
                        </span>
                        <span className="font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#85866A]">
                          {catArticles.length} Articles
                        </span>
                      </div>

                      <h3 className="font-heading text-[22px] sm:text-[24px] font-extrabold text-[#252522] dark:text-[#F8F7F3] group-hover:text-[#C87550] transition-colors mb-2.5">
                        <Link href={`/tech-articles?category=${cat.id}#articles`}>
                          {cat.label}
                        </Link>
                      </h3>

                      <p className="text-[15px] text-[#77746D] dark:text-[#A6A39B] leading-[1.68] mb-5">
                        {cat.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {cat.topics.slice(0, 4).map((t) => (
                          <span
                            key={t}
                            className="text-xs font-medium px-2.5 py-0.5 bg-[#F8F7F3] dark:bg-[#141412] border border-[#E7E3DB] dark:border-[#2C2B26] text-[#77746D] dark:text-[#A6A39B]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <ul className="space-y-2.5 pt-4 border-t border-[#E7E3DB] dark:border-[#2C2B26] mb-6">
                        {picks.map((art) => (
                          <li key={art.slug} className="truncate text-sm font-semibold text-[#252522] dark:text-[#F8F7F3]">
                            <Link
                              href={`/articles/${art.slug}`}
                              className="hover:text-[#C87550] hover:underline underline-offset-4 transition-colors"
                            >
                              &rarr; {art.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      href={`/tech-articles?category=${cat.id}#articles`}
                      className="font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#252522] dark:text-[#F8F7F3] group-hover:text-[#C87550] inline-flex items-center gap-1 transition-colors"
                    >
                      <span>Browse {cat.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. AI HUB DISCOVERY SECTION (Interactive Text-Based Tools & Primers) */}
        <section className="py-16 sm:py-20 bg-[#FFFFFF] dark:bg-[#1B1B18] border-b border-[#E7E3DB] dark:border-[#2C2B26]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-4 mb-8 border-b-2 border-[#252522] dark:border-[#3A3934]">
              <div>
                <span className="font-heading text-xs uppercase tracking-[0.12em] font-bold text-[#C87550] block mb-1">
                  AI Hub · Tools, Primers &amp; Workflows
                </span>
                <h2 className="font-heading text-[28px] sm:text-[36px] font-extrabold text-[#252522] dark:text-[#F8F7F3]">
                  Understand &amp; Use AI Thoughtfully
                </h2>
              </div>
              <Link
                href="/ai-hub"
                className="font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#252522] dark:text-[#F8F7F3] hover:text-[#C87550] mt-3 sm:mt-0 inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Open Full AI Hub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <HomeAIExplorer tools={aiTools} basics={aiBasics} guides={guides} />

            {/* Real Experiments Strip */}
            <div className="mt-10 pt-8 border-t border-[#E7E3DB] dark:border-[#2C2B26] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {aiExperiences.map((exp, idx) => (
                <Link
                  key={exp.slug}
                  href={`/ai-hub/experiences/${exp.slug}`}
                  className="group p-5 bg-[#F8F7F3] dark:bg-[#141412] border border-[#E7E3DB] dark:border-[#2C2B26] hover:border-[#C87550] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <span className="font-heading text-[11px] uppercase tracking-[0.1em] font-bold text-[#85866A] block mb-2">
                      Experiment 0{idx + 1} · {exp.category}
                    </span>
                    <h3 className="font-heading text-base font-bold text-[#252522] dark:text-[#F8F7F3] group-hover:text-[#C87550] transition-colors leading-snug mb-2">
                      {exp.title}
                    </h3>
                  </div>
                  <span className="text-xs font-heading font-semibold text-[#77746D] group-hover:text-[#C87550]">
                    {exp.readTime} &rarr;
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 5. MY JOURNEY STORYTELLING SECTION (Text Narrative & Chronological Rail) */}
        <section className="py-16 sm:py-20 bg-[#F8F7F3] dark:bg-[#141412]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left Storytelling Narrative */}
              <div className="lg:col-span-5 lg:sticky lg:top-24">
                <span className="font-heading text-xs uppercase tracking-[0.12em] font-bold text-[#C87550] block mb-2">
                  Personal Journal · Build Notes
                </span>
                <h2 className="font-heading text-[28px] sm:text-[36px] font-extrabold text-[#252522] dark:text-[#F8F7F3] leading-[1.15] mb-4">
                  My Journey Building &amp; Learning in Public
                </h2>
                <p className="text-base text-[#77746D] dark:text-[#A6A39B] leading-[1.72] mb-6">
                  First-hand documentation of real technical experiments, daily AI coding habits, what failed during testing, and the lessons that shaped this publication.
                </p>

                <blockquote className="pl-5 border-l-2 border-[#C87550] font-heading text-lg font-bold text-[#252522] dark:text-[#F8F7F3] leading-snug mb-7">
                  &ldquo;Honest logs beat polished retrospectives. Every real build leaves clues worth sharing.&rdquo;
                </blockquote>

                <Link
                  href="/my-journey"
                  className="inline-flex items-center gap-2 px-5 py-3 border border-[#252522] dark:border-[#5C5A52] bg-[#FFFFFF] dark:bg-[#1B1B18] font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#252522] dark:text-[#F8F7F3] hover:bg-[#252522] hover:text-[#F8F7F3] dark:hover:bg-[#C87550] dark:hover:border-[#C87550] transition-colors"
                >
                  <span>Explore Full Timeline</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Right Text Timeline */}
              <div className="lg:col-span-7 border-l border-[#E7E3DB] dark:border-[#2C2B26] pl-6 sm:pl-8 space-y-8">
                {journeyEntries.map((entry, idx) => (
                  <article key={entry.slug} className="relative group pb-8 border-b border-[#E7E3DB] dark:border-[#2C2B26] last:border-b-0 last:pb-0">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[30px] sm:-left-[38px] top-1.5 w-2.5 h-2.5 bg-[#C87550]"
                    />
                    <div className="flex flex-wrap items-center gap-2.5 font-heading text-xs uppercase tracking-[0.08em] font-bold text-[#85866A] mb-2">
                      <span className="text-[#C87550]">0{idx + 1} · {entry.track}</span>
                      <span>·</span>
                      <span>{entry.date}</span>
                      <span>·</span>
                      <span>{entry.readTime}</span>
                    </div>

                    <h3 className="font-heading text-[20px] sm:text-[23px] font-bold text-[#252522] dark:text-[#F8F7F3] group-hover:text-[#C87550] group-hover:underline underline-offset-4 transition-colors mb-2 leading-snug">
                      <Link href={`/my-journey/${entry.slug}`}>{entry.title}</Link>
                    </h3>

                    <p className="text-[15px] text-[#77746D] dark:text-[#A6A39B] leading-[1.68] mb-3.5">
                      {entry.subtitle}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {entry.toolsUsed.map((tool) => (
                          <span
                            key={tool}
                            className="text-xs font-medium px-2.5 py-0.5 bg-[#FFFFFF] dark:bg-[#1B1B18] border border-[#E7E3DB] dark:border-[#2C2B26] text-[#77746D] dark:text-[#A6A39B]"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                      <Link
                        href={`/my-journey/${entry.slug}`}
                        className="font-heading text-xs font-bold text-[#252522] dark:text-[#F8F7F3] group-hover:text-[#C87550]"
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

        <NewsletterSignup />
      </main>

      <Footer />
    </div>
  );
}
