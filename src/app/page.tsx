import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import HomeHeroSection, { type HeroSpotlightItem } from "@/components/home/HomeHeroSection";
import Footer from "@/components/layout/Footer";
import NewsletterSignup from "@/components/editorial/NewsletterSignup";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import { aiTools } from "@/data/aiTools";
import { aiBasics } from "@/data/aiBasics";
import { guides } from "@/data/guides";
import { journeyEntries } from "@/data/myJourneyData";
import { allSubjects } from "@/data/learn";
import {
  editorialArticles,
  TECH_ARTICLE_SUBCATEGORIES,
  getArticlesByTechSubcategory,
  getTechSubcategory,
} from "@/data/editorialArticles";

export const metadata: Metadata = buildPageMetadata({
  title: "Design The Thought — Creative Technology & Digital Publication",
  description:
    "Explore technology, understand artificial intelligence, read open study guides, and follow real software engineering build notes.",
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  const heroPrimaryArticle =
    editorialArticles.find((a) => a.slug === "future-of-ai-agents-productivity") ||
    editorialArticles[1] ||
    editorialArticles[0];

  const heroSecondaryArticle =
    editorialArticles.find((a) => a.categorySlug === "design-growth") ||
    editorialArticles[2] ||
    editorialArticles[0];

  const spotlights: HeroSpotlightItem[] = [heroPrimaryArticle, heroSecondaryArticle]
    .filter((a): a is NonNullable<typeof a> => Boolean(a))
    .map((article) => ({
      slug: article.slug,
      href: `/articles/${article.slug}`,
      categoryLabel: getTechSubcategory(article).label,
      title: article.title,
      description: article.subtitle || article.excerpt,
      publishedDate: article.publishedDate,
      readTime: article.readTime,
    }));

  const leadFeatured =
    editorialArticles.find(
      (a) => a.slug === "how-do-large-language-models-generate-responses"
    ) || editorialArticles[0];

  const supportingFeatured = [
    editorialArticles.find(
      (a) =>
        a.categorySlug === "ai-tech" &&
        a.slug !== leadFeatured?.slug &&
        a.slug !== heroPrimaryArticle?.slug
    ),
    editorialArticles.find((a) => a.categorySlug === "startups-biz"),
    editorialArticles.find((a) => a.categorySlug === "design-growth" && a.slug !== heroSecondaryArticle?.slug),
    editorialArticles.filter((a) => a.categorySlug === "startups-biz")[1],
  ].filter((a): a is NonNullable<typeof a> => Boolean(a));

  const usedSlugs = new Set([
    heroPrimaryArticle?.slug,
    heroSecondaryArticle?.slug,
    leadFeatured?.slug,
    ...supportingFeatured.map((a) => a.slug),
  ]);

  const latestArticles = editorialArticles
    .filter((a) => !usedSlugs.has(a.slug))
    .slice(0, 6);

  const featuredTools = aiTools.filter((t) => t.featured).slice(0, 3);
  const featuredSubjects = allSubjects.slice(0, 4);

  const breadcrumbsSchema = buildBreadcrumbSchema(
    [{ name: "Home", url: "/" }],
    siteConfig.url
  );

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#EAECF5] dark:bg-[#090C12] text-[#172033] dark:text-[#F5F6FA] transition-colors">
      <JsonLd data={breadcrumbsSchema} />

      <main className="flex-1 w-full px-3 sm:px-6 lg:px-8 pt-3 sm:pt-5 pb-8 space-y-8">
        {/* 1. ENCLOSED ROUNDED CREATIVE-TECH HERO CONTAINER */}
        <div
          className="relative w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[34px] border border-[#BDC7D8] dark:border-[#242C40] bg-[#D4DBE6] dark:bg-[#111622] shadow-[0_28px_80px_-24px_rgba(22,30,52,0.16)] overflow-hidden"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 68% 60% at 50% 44%, rgba(255,255,255,0.44), transparent 70%), radial-gradient(circle at 82% 20%, rgba(43,78,255,0.08), transparent 45%)",
          }}
        >
          <Navbar embedded />
          <HomeHeroSection
            spotlights={spotlights}
            totalArticles={editorialArticles.length}
            totalTools={aiTools.length}
            pillarsCount={TECH_ARTICLE_SUBCATEGORIES.length}
          />
        </div>

        {/* 2. FEATURED ARTICLES (Varied Editorial Spread Inside Cool Ice-Grey Surface) */}
        {leadFeatured && (
          <section className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#F5F7FB] dark:bg-[#131826] p-6 sm:p-10 lg:p-12 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-5 mb-9 border-b border-[#D7DFEC] dark:border-[#252D40]">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#2B4EFF] dark:text-[#5D7BFF] font-semibold block mb-1.5">
                  01 / Featured Articles
                </span>
                <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#172033] dark:text-[#F5F6FA]">
                  Lead Essay &amp; Editorial Dispatches
                </h2>
              </div>
              <Link
                href="/tech-articles"
                className="font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#172033] dark:text-[#F5F6FA] hover:text-[#2B4EFF] mt-3 sm:mt-0 inline-flex items-center gap-1.5 transition-colors"
              >
                <span>All {editorialArticles.length} Articles</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left Prominent Editorial Feature */}
              <article className="lg:col-span-7 group rounded-[24px] bg-[#E5EAF3] dark:bg-[#182032] border border-[#C5CFE0] dark:border-[#2A334B] border-t-4 border-t-[#2B4EFF] p-7 sm:p-9">
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs uppercase tracking-[0.08em] text-[#4C566E] dark:text-[#A9AEBE] mb-4">
                  <span className="px-3 py-1 rounded-full bg-[#FFFFFF] dark:bg-[#222B40] text-[#2B4EFF] dark:text-[#5D7BFF] font-semibold">
                    {getTechSubcategory(leadFeatured).label}
                  </span>
                  <span>{leadFeatured.publishedDate}</span>
                  <span>·</span>
                  <span>{leadFeatured.readTime}</span>
                </div>

                <h3 className="font-heading text-2xl sm:text-[32px] font-extrabold text-[#172033] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] transition-colors leading-[1.15] mb-4">
                  <Link href={`/articles/${leadFeatured.slug}`}>{leadFeatured.title}</Link>
                </h3>

                <p className="text-base sm:text-[17px] text-[#455068] dark:text-[#A9B3C9] leading-[1.7] mb-6">
                  {leadFeatured.subtitle || leadFeatured.excerpt}
                </p>

                {leadFeatured.sections[0]?.body[0] && (
                  <blockquote className="pl-5 border-l-2 border-[#6D4AFF] text-sm sm:text-[15px] text-[#172033]/90 dark:text-[#F5F6FA]/90 leading-[1.7] mb-7 line-clamp-3">
                    {leadFeatured.sections[0].body[0]}
                  </blockquote>
                )}

                <div className="pt-5 border-t border-[#C5CFE0] dark:border-[#2B354C] flex items-center justify-between text-xs">
                  <span className="font-heading font-semibold text-[#4C566E] dark:text-[#A9B3C9]">
                    By {leadFeatured.author.name}
                  </span>
                  <Link
                    href={`/articles/${leadFeatured.slug}`}
                    className="px-4 py-2 rounded-full bg-[#FFFFFF] dark:bg-[#222B40] font-heading font-bold text-[#172033] dark:text-[#5D7BFF] hover:bg-[#2B4EFF] hover:text-white inline-flex items-center gap-1 transition-colors"
                  >
                    <span>Read full essay</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>

              {/* Right Supporting Dispatches List */}
              <div className="lg:col-span-5 divide-y divide-[#D7DFEC] dark:divide-[#262F44] border-t border-[#172033] dark:border-[#2C354C]">
                {supportingFeatured.map((article, idx) => (
                  <article key={article.slug} className="group py-5 sm:py-6 first:pt-5 last:pb-0">
                    <div className="flex items-start gap-4">
                      <span className="font-mono text-sm font-bold text-[#2B4EFF] dark:text-[#5D7BFF] pt-1 shrink-0">
                        0{idx + 1}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#535E75] dark:text-[#9BA6BE] mb-1.5">
                          <span className="text-[#2B4EFF] dark:text-[#5D7BFF] font-semibold">
                            {getTechSubcategory(article).label}
                          </span>
                          <span>·</span>
                          <span>{article.publishedDate}</span>
                          <span>·</span>
                          <span>{article.readTime}</span>
                        </div>
                        <h3 className="font-heading text-lg sm:text-[20px] font-bold text-[#172033] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] group-hover:underline underline-offset-4 transition-colors leading-snug mb-1.5">
                          <Link href={`/articles/${article.slug}`}>{article.title}</Link>
                        </h3>
                        <p className="text-sm text-[#4C566E] dark:text-[#A9B3C9] line-clamp-2 leading-relaxed">
                          {article.subtitle || article.excerpt}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 3. DISCOVER DESIGN THE THOUGHT (Four Distinctive Content Destinations) */}
        <section className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#D9E0EB] dark:bg-[#101521] p-6 sm:p-10 lg:p-12 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-5 mb-9 border-b border-[#BCC7D9] dark:border-[#242D42]">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#2B4EFF] dark:text-[#5D7BFF] font-semibold block mb-1.5">
                02 / Platform Destinations
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#172033] dark:text-[#F5F6FA]">
                Discover Design The Thought
              </h2>
            </div>
            <span className="font-mono text-xs text-[#4C566E] dark:text-[#9BA6BE] mt-2 sm:mt-0">
              Four core publication pillars
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Destination 1: AI Hub (Deep Navy Architectural Card) */}
            <div className="lg:col-span-6 rounded-[24px] bg-[#141B2B] border border-[#25304A] p-7 sm:p-8 text-[#F5F6FA] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="px-3 py-1 rounded-full bg-[#2B4EFF]/20 border border-[#2B4EFF]/40 font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-[#6E8BFF]">
                    01 · AI Hub
                  </span>
                  <span className="font-mono text-xs text-[#9BA6BE]">
                    {aiTools.length} Tools · {aiBasics.length} Primers · {guides.length} Guides
                  </span>
                </div>

                <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-white mb-3">
                  AI Knowledge &amp; Tool Discovery
                </h3>
                <p className="text-sm sm:text-base text-[#A9B3C9] leading-[1.7] mb-6">
                  Evaluations of ChatGPT, Claude, Gemini, Perplexity, Cursor, and Canva alongside plain-English breakdowns of LLMs, RAG, and AI agents.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                  {featuredTools.map((tool) => (
                    <Link
                      key={tool.slug}
                      href={`/ai-hub/tools/${tool.slug}`}
                      className="p-3.5 rounded-2xl bg-[#1C2438] border border-[#2C3754] hover:border-[#2B4EFF] transition-colors"
                    >
                      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#6E8BFF] block mb-1">
                        {tool.category}
                      </span>
                      <span className="font-heading text-sm font-bold text-white block">
                        {tool.name}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                href="/ai-hub"
                className="inline-flex items-center gap-2 font-heading text-xs uppercase tracking-[0.1em] font-bold text-white hover:text-[#6E8BFF] transition-colors w-fit"
              >
                <span>Enter AI Hub</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Destination 2: Tech Articles (Clean White Publication Card) */}
            <div className="lg:col-span-6 rounded-[24px] bg-[#FFFFFF] dark:bg-[#151C2B] border border-[#C5CFE0] dark:border-[#263047] p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="px-3 py-1 rounded-full bg-[#ECEFF5] dark:bg-[#1D2538] font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-[#172033] dark:text-[#F5F6FA]">
                    02 · Tech Articles
                  </span>
                  <span className="font-mono text-xs text-[#535E75] dark:text-[#9BA6BE]">
                    {editorialArticles.length} Dispatches
                  </span>
                </div>

                <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#172033] dark:text-[#F5F6FA] mb-3">
                  Technology, Startups &amp; Design
                </h3>
                <p className="text-sm sm:text-base text-[#4C566E] dark:text-[#A9B3C9] leading-[1.7] mb-6">
                  Organized into three focused editorial desks exploring emerging systems, venture strategy, and product craftsmanship.
                </p>

                <div className="divide-y divide-[#E2E7F1] dark:divide-[#263047] border-t border-b border-[#E2E7F1] dark:border-[#263047] mb-6">
                  {TECH_ARTICLE_SUBCATEGORIES.map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/tech-articles?category=${cat.id}#articles`}
                      className="group py-3 flex items-center justify-between text-sm"
                    >
                      <span className="font-heading font-bold text-[#172033] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] transition-colors">
                        {cat.label}
                      </span>
                      <span className="font-mono text-xs text-[#535E75] group-hover:text-[#2B4EFF]">
                        {getArticlesByTechSubcategory(cat.id).length} articles &rarr;
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                href="/tech-articles"
                className="inline-flex items-center gap-2 font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#2B4EFF] dark:text-[#5D7BFF] hover:underline w-fit"
              >
                <span>Browse Tech Articles</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Destination 3: My Journey (Left Cobalt-Violet Story Panel) */}
            <div className="lg:col-span-5 rounded-[24px] bg-[#F5F7FB] dark:bg-[#151C2B] border border-[#C5CFE0] dark:border-[#263047] border-l-4 border-l-[#6D4AFF] p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-[#6D4AFF] dark:text-[#957BFF] block mb-4">
                  03 · My Journey
                </span>
                <h3 className="font-heading text-2xl font-extrabold text-[#172033] dark:text-[#F5F6FA] mb-3">
                  Story-Driven Build Logs
                </h3>
                <p className="text-sm sm:text-base text-[#4C566E] dark:text-[#A9B3C9] leading-[1.7] mb-5">
                  Personal notes on building this platform, testing AI workflows in daily editors, obstacles encountered, and lessons carried forward.
                </p>

                <div className="space-y-2.5 mb-6">
                  {journeyEntries.slice(0, 2).map((entry) => (
                    <Link
                      key={entry.slug}
                      href={`/my-journey/${entry.slug}`}
                      className="block p-3.5 rounded-2xl bg-[#FFFFFF] dark:bg-[#1D2538] border border-[#DCE2EE] dark:border-[#2C364F] hover:border-[#6D4AFF] transition-colors"
                    >
                      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#6D4AFF] dark:text-[#957BFF] block mb-0.5">
                        {entry.theme} · {entry.date}
                      </span>
                      <span className="font-heading text-sm font-bold text-[#172033] dark:text-[#F5F6FA]">
                        {entry.title}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                href="/my-journey"
                className="inline-flex items-center gap-2 font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#172033] dark:text-[#F5F6FA] hover:text-[#6D4AFF] transition-colors w-fit"
              >
                <span>Read Personal Journey</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Destination 4: Open Study Library (/learn) */}
            <div
              className="lg:col-span-7 rounded-[24px] border border-[#C5CFE0] dark:border-[#263047] bg-[#FFFFFF]/85 dark:bg-[#151C2B] p-7 sm:p-8 flex flex-col justify-between"
              style={{
                backgroundImage:
                  "radial-gradient(ellipse 68% 58% at 94% 16%, rgba(43, 78, 255, 0.08), transparent 70%)",
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="px-3 py-1 rounded-full bg-[#ECEFF5] dark:bg-[#1D2538] font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-[#2B4EFF] dark:text-[#5D7BFF]">
                    04 · Study Library
                  </span>
                  <span className="font-mono text-xs text-[#535E75] dark:text-[#9BA6BE]">
                    {allSubjects.length} Study Subjects
                  </span>
                </div>

                <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#172033] dark:text-[#F5F6FA] mb-3">
                  Open Engineering &amp; CS Study Guides
                </h3>
                <p className="text-sm sm:text-base text-[#4C566E] dark:text-[#A9B3C9] leading-[1.7] mb-5">
                  Multi-chapter curricula across cloud architecture, machine learning, web development, operating systems, databases, and engineering design.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
                  {featuredSubjects.map((subject) => (
                    <Link
                      key={subject.slug}
                      href={`/learn/${subject.slug}`}
                      className="p-4 rounded-2xl bg-[#F5F7FB] dark:bg-[#1B2233] border border-[#D4DCEB] dark:border-[#2C364F] hover:border-[#2B4EFF] transition-colors"
                    >
                      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#2B4EFF] dark:text-[#5D7BFF] block mb-1">
                        {subject.domain}
                      </span>
                      <span className="font-heading text-sm font-bold text-[#172033] dark:text-[#F5F6FA] leading-snug block">
                        {subject.shortTitle}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                href="/learn"
                className="inline-flex items-center gap-2 font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#2B4EFF] dark:text-[#5D7BFF] hover:underline w-fit"
              >
                <span>Open Study Library</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* 4. LATEST INSIGHTS (Clean Rounded Magazine Article Index) */}
        <section className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#FFFFFF] dark:bg-[#131826] p-6 sm:p-10 lg:p-12 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-5 mb-9 border-b border-[#DFE5F0] dark:border-[#262F44]">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#2B4EFF] dark:text-[#5D7BFF] font-semibold block mb-1.5">
                03 / Latest Insights
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#172033] dark:text-[#F5F6FA]">
                Recent Editorial Dispatches
              </h2>
            </div>
            <Link
              href="/tech-articles#articles"
              className="px-5 py-2.5 rounded-full border border-[#D4DCEB] dark:border-[#2C364F] bg-[#F5F7FB] dark:bg-[#1A2133] font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#172033] dark:text-[#F5F6FA] hover:border-[#2B4EFF] hover:text-[#2B4EFF] mt-3 sm:mt-0 inline-flex items-center gap-1.5 transition-colors w-fit"
            >
              <span>View All Articles</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestArticles.map((article) => (
              <article
                key={article.slug}
                className="group rounded-[22px] bg-[#F5F7FB] dark:bg-[#171F30] border border-[#D7DFEC] dark:border-[#273149] hover:border-[#2B4EFF] p-6 editorial-card flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#535E75] dark:text-[#9BA6BE] mb-3.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#FFFFFF] dark:bg-[#222B40] border border-[#D7DFEC] dark:border-[#2E3852] text-[#2B4EFF] dark:text-[#5D7BFF] font-semibold">
                      {getTechSubcategory(article).label}
                    </span>
                    <span>{article.readTime}</span>
                  </div>

                  <h3 className="font-heading text-xl font-bold text-[#172033] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] transition-colors mb-2.5 leading-snug">
                    <Link href={`/articles/${article.slug}`}>{article.title}</Link>
                  </h3>

                  <p className="text-sm text-[#4C566E] dark:text-[#A9B3C9] leading-[1.68] line-clamp-3">
                    {article.subtitle || article.excerpt}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-[#D7DFEC] dark:border-[#273149] flex items-center justify-between text-xs">
                  <span className="font-mono text-[#6B768E]">
                    {article.publishedDate}
                  </span>
                  <Link
                    href={`/articles/${article.slug}`}
                    className="font-heading font-bold text-[#172033] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] inline-flex items-center gap-1 transition-colors"
                  >
                    <span>Read</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 5. ABOUT DESIGN THE THOUGHT (Restrained Deep Navy Contrast Container) */}
        <section className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] bg-[#141B2B] border border-[#25304A] p-7 sm:p-10 lg:p-12 text-[#F5F6FA] shadow-[0_18px_50px_-24px_rgba(12,16,28,0.45)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#6E8BFF] font-semibold block mb-3">
                04 / About This Publication
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white leading-[1.15] mb-4">
                Built for Clarity in an Age of Rapid Technological Change.
              </h2>
              <p className="text-base sm:text-lg text-[#A9B3C9] leading-[1.75] max-w-2xl mb-6">
                Design The Thought exists to make complex ideas approachable without watering them down. From transformer architectures and practical developer tooling to open study notes and scientific curiosities, every page is written to reward careful reading.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="px-5 py-2.5 rounded-full bg-[#2B4EFF] hover:bg-[#5D7BFF] text-white font-heading text-xs uppercase tracking-[0.1em] font-bold transition-colors"
                >
                  About Design The Thought
                </Link>
                <Link
                  href="/learn"
                  className="px-5 py-2.5 rounded-full border border-[#2D3852] bg-[#1C2438] hover:border-[#6E8BFF] text-white font-heading text-xs uppercase tracking-[0.1em] font-bold transition-colors"
                >
                  Browse Study Library
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-[#1C2438] border border-[#2C3754]">
                <span className="font-heading text-3xl font-extrabold text-[#6E8BFF] block mb-1">
                  {editorialArticles.length}
                </span>
                <span className="font-heading text-xs font-semibold text-[#A9B3C9]">
                  Long-Form Editorial Articles
                </span>
              </div>
              <div className="p-5 rounded-2xl bg-[#1C2438] border border-[#2C3754]">
                <span className="font-heading text-3xl font-extrabold text-white block mb-1">
                  18
                </span>
                <span className="font-heading text-xs font-semibold text-[#A9B3C9]">
                  Multi-Chapter Study Subjects
                </span>
              </div>
              <div className="p-5 rounded-2xl bg-[#1C2438] border border-[#2C3754]">
                <span className="font-heading text-3xl font-extrabold text-white block mb-1">
                  {aiTools.length + aiBasics.length + guides.length}
                </span>
                <span className="font-heading text-xs font-semibold text-[#A9B3C9]">
                  AI Tools, Primers &amp; Guides
                </span>
              </div>
              <div className="p-5 rounded-2xl bg-[#1C2438] border border-[#2C3754]">
                <span className="font-heading text-3xl font-extrabold text-[#957BFF] block mb-1">
                  {journeyEntries.length}
                </span>
                <span className="font-heading text-xs font-semibold text-[#A9B3C9]">
                  Personal Build Logs &amp; Notes
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 6. NEWSLETTER DISPATCH */}
        <NewsletterSignup />
      </main>

      <Footer />
    </div>
  );
}
