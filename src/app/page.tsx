import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import NewsletterSignup from "@/components/editorial/NewsletterSignup";
import MediumFeedSection from "@/components/medium/MediumFeedSection";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { fetchMediumArticles } from "@/lib/mediumRss";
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

export const revalidate = 900;

export default async function HomePage() {
  const mediumFeed = await fetchMediumArticles();

  const heroPrimaryArticle =
    editorialArticles.find((a) => a.slug === "future-of-ai-agents-productivity") ||
    editorialArticles[1] ||
    editorialArticles[0];

  const heroSecondaryArticle =
    editorialArticles.find((a) => a.categorySlug === "design-growth") ||
    editorialArticles[2] ||
    editorialArticles[0];

  const spotlights = [heroPrimaryArticle, heroSecondaryArticle]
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

  const featuredCollectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Design The Thought — Creative Technology & Digital Publication",
    description:
      "Explore technology, understand artificial intelligence, read open study guides, and follow real software engineering build notes.",
    url: siteConfig.url,
    inLanguage: "en",
    isPartOf: {
      "@id": `${siteConfig.url}/#website`,
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: [
        { "@type": "ListItem", position: 1, url: siteConfig.getCanonicalUrl("/ai-hub"), name: "AI Hub" },
        { "@type": "ListItem", position: 2, url: siteConfig.getCanonicalUrl("/tech-articles"), name: "Tech Articles" },
        { "@type": "ListItem", position: 3, url: siteConfig.getCanonicalUrl("/category/ai-tech"), name: "AI & Tech" },
        { "@type": "ListItem", position: 4, url: siteConfig.getCanonicalUrl("/category/startups-biz"), name: "Startups & Biz" },
        { "@type": "ListItem", position: 5, url: siteConfig.getCanonicalUrl("/category/design-growth"), name: "Design & Growth" },
        { "@type": "ListItem", position: 6, url: siteConfig.getCanonicalUrl("/my-journey"), name: "My Journey" },
        { "@type": "ListItem", position: 7, url: siteConfig.getCanonicalUrl("/learn"), name: "Open Study Library" },
      ],
    },
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#F4F9FD] dark:bg-[#0F1821] text-[#283D50] dark:text-[#EAF2F8] transition-colors">
      <JsonLd data={[breadcrumbsSchema, featuredCollectionSchema]} />

      <Navbar />

      <main className="flex-1 w-full">
        {/* 1. EDITORIAL HERO SECTION */}
        <section className="w-full bg-[#F4F9FD] dark:bg-[#0F1821] py-14 sm:py-20 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Editorial Headline & Intro */}
            <div className="lg:col-span-7">
              <span className="inline-block font-mono text-[11px] uppercase tracking-[0.14em] text-[#527D9D] dark:text-[#7DAAC9] font-semibold mb-4">
                Independent Technology &amp; Digital Publication
              </span>

              <h1 className="font-heading text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-[-0.025em] leading-[1.08] text-[#283D50] dark:text-[#EAF2F8] mb-5">
                Clear Thinking on
                <span className="block text-[#527D9D] dark:text-[#7DAAC9]">
                  AI, Code &amp; Craft.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#687A89] dark:text-[#9BB0C2] leading-[1.7] max-w-xl mb-8">
                Thoughtful articles, practical AI tool guides, software engineering build logs,
                and open multi-chapter study notes built for calm, focused reading.
              </p>

              <div className="flex flex-wrap items-center gap-3 mb-10">
                <Link
                  href="/tech-articles"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[6px] bg-[#283D50] dark:bg-[#527D9D] text-white font-heading text-sm font-semibold hover:bg-[#527D9D] dark:hover:bg-[#7DAAC9] transition-colors"
                >
                  <span>Read Tech Articles</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/ai-hub"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-[#283D50] dark:text-[#EAF2F8] font-heading text-sm font-semibold hover:border-[#A9CCE5] hover:text-[#527D9D] transition-colors"
                >
                  <span>Explore AI Hub</span>
                </Link>
              </div>

              {/* Quiet Editorial Metrics Strip */}
              <div className="pt-6 border-t border-[#DCE8F1] dark:border-[#24384A] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-[#687A89] dark:text-[#9BB0C2]">
                <span>{editorialArticles.length} Editorial Essays</span>
                <span className="text-[#A9CCE5]">/</span>
                <span>{aiTools.length} AI Tool Reviews</span>
                <span className="text-[#A9CCE5]">/</span>
                <span>{allSubjects.length} Open Study Subjects</span>
                <span className="text-[#A9CCE5]">/</span>
                <span>{TECH_ARTICLE_SUBCATEGORIES.length} Core Desks</span>
              </div>
            </div>

            {/* Right Curated Spotlight Column */}
            <aside
              aria-label="Featured reading spotlights"
              className="lg:col-span-5 rounded-[8px] bg-[#EAF3FA] dark:bg-[#13222F] border border-[#DCE8F1] dark:border-[#24384A] p-6 sm:p-8"
            >
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#DCE8F1] dark:border-[#24384A]">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-[#527D9D] dark:text-[#7DAAC9]">
                  Editor&apos;s Spotlight
                </span>
                <Link
                  href="/tech-articles"
                  className="font-heading text-xs font-semibold text-[#283D50] dark:text-[#EAF2F8] hover:text-[#527D9D] inline-flex items-center gap-1 transition-colors"
                >
                  <span>Browse all</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="divide-y divide-[#DCE8F1] dark:divide-[#24384A]">
                {spotlights.map((item, idx) => (
                  <article
                    key={item.slug}
                    className={`group ${idx === 0 ? "pb-5" : "pt-5"}`}
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.08em] text-[#687A89] dark:text-[#9BB0C2] mb-2">
                      <span className="px-2 py-0.5 rounded-[4px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] text-[#527D9D] dark:text-[#7DAAC9] font-semibold">
                        {item.categoryLabel}
                      </span>
                      <span>
                        {item.publishedDate} · {item.readTime}
                      </span>
                    </div>

                    <h2 className="font-heading text-lg sm:text-xl font-bold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] dark:group-hover:text-[#7DAAC9] leading-snug mb-1.5 transition-colors">
                      <Link href={item.href}>{item.title}</Link>
                    </h2>

                    <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </article>
                ))}
              </div>
            </aside>
          </div>
        </section>

        {/* 1B. LATEST FROM MEDIUM (All Categories, Newest First) */}
        <MediumFeedSection
          initialPosts={mediumFeed.posts}
          initialError={mediumFeed.error}
          section="all"
          eyebrow="Latest on Medium · @learnwithme24"
          heading="Newest Stories Published on Medium"
          subheading="Fresh articles synced directly from our Medium publication across AI, web development, programming, and learning notes."
          limit={5}
          variant="featured-split"
          band="white"
        />

        {/* 2. FEATURED ARTICLES (Asymmetric Editorial Spread on Soft Light Blue Band) */}
        {leadFeatured && (
          <section className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#EAF3FA] dark:bg-[#13222F]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-5 mb-9 border-b border-[#DCE8F1] dark:border-[#24384A]">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#527D9D] dark:text-[#7DAAC9] font-semibold block mb-1.5">
                    01 / Featured Articles
                  </span>
                  <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#283D50] dark:text-[#EAF2F8] tracking-[-0.02em]">
                    Lead Essay &amp; Editorial Dispatches
                  </h2>
                </div>
                <Link
                  href="/tech-articles"
                  className="font-heading text-xs uppercase tracking-[0.08em] font-semibold text-[#283D50] dark:text-[#EAF2F8] hover:text-[#527D9D] mt-3 sm:mt-0 inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>All {editorialArticles.length} Articles</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                {/* Left Prominent Editorial Feature */}
                <article className="lg:col-span-7 group rounded-[8px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] border-t-4 border-t-[#527D9D] p-7 sm:p-9">
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs uppercase tracking-[0.08em] text-[#687A89] dark:text-[#9BB0C2] mb-4">
                    <span className="px-2.5 py-0.5 rounded-[4px] bg-[#E5F1FA] dark:bg-[#172837] border border-[#DCE8F1] dark:border-[#24384A] text-[#527D9D] dark:text-[#7DAAC9] font-semibold">
                      {getTechSubcategory(leadFeatured).label}
                    </span>
                    <span>{leadFeatured.publishedDate}</span>
                    <span>·</span>
                    <span>{leadFeatured.readTime}</span>
                  </div>

                  <h3 className="font-heading text-2xl sm:text-[30px] font-extrabold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] dark:group-hover:text-[#7DAAC9] transition-colors leading-[1.18] mb-4">
                    <Link href={`/articles/${leadFeatured.slug}`}>{leadFeatured.title}</Link>
                  </h3>

                  <p className="text-base sm:text-[17px] text-[#687A89] dark:text-[#9BB0C2] leading-[1.7] mb-6">
                    {leadFeatured.subtitle || leadFeatured.excerpt}
                  </p>

                  {leadFeatured.sections[0]?.body[0] && (
                    <blockquote className="pl-5 border-l-2 border-[#A9CCE5] dark:border-[#33536D] text-sm sm:text-[15px] text-[#283D50]/90 dark:text-[#EAF2F8]/90 leading-[1.7] mb-7 line-clamp-3">
                      {leadFeatured.sections[0].body[0]}
                    </blockquote>
                  )}

                  <div className="pt-5 border-t border-[#DCE8F1] dark:border-[#24384A] flex items-center justify-between text-xs">
                    <span className="font-heading font-semibold text-[#687A89] dark:text-[#9BB0C2]">
                      By {leadFeatured.author.name}
                    </span>
                    <Link
                      href={`/articles/${leadFeatured.slug}`}
                      className="px-4 py-2 rounded-[6px] bg-[#E5F1FA] dark:bg-[#172837] font-heading font-bold text-[#283D50] dark:text-[#7DAAC9] hover:bg-[#283D50] hover:text-white inline-flex items-center gap-1 transition-colors"
                    >
                      <span>Read full essay</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>

                {/* Right Supporting Dispatches List */}
                <div className="lg:col-span-5 divide-y divide-[#DCE8F1] dark:divide-[#24384A] border-t border-[#283D50] dark:border-[#33536D]">
                  {supportingFeatured.map((article, idx) => (
                    <article key={article.slug} className="group py-5 sm:py-6 first:pt-5 last:pb-0">
                      <div className="flex items-start gap-4">
                        <span className="font-mono text-sm font-bold text-[#527D9D] dark:text-[#7DAAC9] pt-1 shrink-0">
                          0{idx + 1}
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#687A89] dark:text-[#9BB0C2] mb-1.5">
                            <span className="text-[#527D9D] dark:text-[#7DAAC9] font-semibold">
                              {getTechSubcategory(article).label}
                            </span>
                            <span>·</span>
                            <span>{article.publishedDate}</span>
                            <span>·</span>
                            <span>{article.readTime}</span>
                          </div>
                          <h3 className="font-heading text-lg sm:text-[19px] font-bold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] group-hover:underline underline-offset-4 transition-colors leading-snug mb-1.5">
                            <Link href={`/articles/${article.slug}`}>{article.title}</Link>
                          </h3>
                          <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] line-clamp-2 leading-relaxed">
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

        {/* 3. DISCOVER DESIGN THE THOUGHT (Four Distinctive Content Destinations on White Band) */}
        <section className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-5 mb-9 border-b border-[#DCE8F1] dark:border-[#24384A]">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#527D9D] dark:text-[#7DAAC9] font-semibold block mb-1.5">
                  02 / Platform Destinations
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#283D50] dark:text-[#EAF2F8] tracking-[-0.02em]">
                  Discover Design The Thought
                </h2>
              </div>
              <span className="font-mono text-xs text-[#687A89] dark:text-[#9BB0C2] mt-2 sm:mt-0">
                Four core publication pillars
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Destination 1: AI Hub (Powder Blue Editorial Track) */}
              <div className="lg:col-span-6 rounded-[8px] bg-[#E5F1FA] dark:bg-[#172837] border border-[#DCE8F1] dark:border-[#24384A] p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="px-2.5 py-0.5 rounded-[4px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] font-mono text-[11px] uppercase tracking-[0.1em] font-semibold text-[#527D9D] dark:text-[#7DAAC9]">
                      01 · AI Hub
                    </span>
                    <span className="font-mono text-xs text-[#687A89] dark:text-[#9BB0C2]">
                      {aiTools.length} Tools · {aiBasics.length} Primers · {guides.length} Guides
                    </span>
                  </div>

                  <h3 className="font-heading text-2xl sm:text-[26px] font-extrabold text-[#283D50] dark:text-[#EAF2F8] mb-3">
                    AI Knowledge &amp; Tool Discovery
                  </h3>
                  <p className="text-sm sm:text-base text-[#687A89] dark:text-[#9BB0C2] leading-[1.7] mb-6">
                    Evaluations of ChatGPT, Claude, Gemini, Perplexity, Cursor, and Canva alongside plain-English breakdowns of LLMs, RAG, and AI agents.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                    {featuredTools.map((tool) => (
                      <Link
                        key={tool.slug}
                        href={`/ai-hub/tools/${tool.slug}`}
                        className="p-3.5 rounded-[6px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] hover:border-[#A9CCE5] transition-colors"
                      >
                        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#527D9D] dark:text-[#7DAAC9] block mb-1">
                          {tool.category}
                        </span>
                        <span className="font-heading text-sm font-bold text-[#283D50] dark:text-[#EAF2F8] block">
                          {tool.name}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>

                <Link
                  href="/ai-hub"
                  className="inline-flex items-center gap-2 font-heading text-xs uppercase tracking-[0.08em] font-bold text-[#283D50] dark:text-[#EAF2F8] hover:text-[#527D9D] transition-colors w-fit"
                >
                  <span>Enter AI Hub</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Destination 2: Tech Articles (Calm Off-White Publication Track) */}
              <div className="lg:col-span-6 rounded-[8px] bg-[#F4F9FD] dark:bg-[#0F1821] border border-[#DCE8F1] dark:border-[#24384A] p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="px-2.5 py-0.5 rounded-[4px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] font-mono text-[11px] uppercase tracking-[0.1em] font-semibold text-[#283D50] dark:text-[#EAF2F8]">
                      02 · Tech Articles
                    </span>
                    <span className="font-mono text-xs text-[#687A89] dark:text-[#9BB0C2]">
                      {editorialArticles.length} Dispatches
                    </span>
                  </div>

                  <h3 className="font-heading text-2xl sm:text-[26px] font-extrabold text-[#283D50] dark:text-[#EAF2F8] mb-3">
                    Technology, Startups &amp; Design
                  </h3>
                  <p className="text-sm sm:text-base text-[#687A89] dark:text-[#9BB0C2] leading-[1.7] mb-6">
                    Organized into three focused editorial desks exploring emerging systems, venture strategy, and product craftsmanship.
                  </p>

                  <div className="divide-y divide-[#DCE8F1] dark:divide-[#24384A] border-t border-b border-[#DCE8F1] dark:border-[#24384A] mb-6">
                    {TECH_ARTICLE_SUBCATEGORIES.map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/category/${cat.id}`}
                        className="group py-3 flex items-center justify-between text-sm"
                      >
                        <span className="font-heading font-bold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] transition-colors">
                          {cat.label}
                        </span>
                        <span className="font-mono text-xs text-[#687A89] dark:text-[#9BB0C2] group-hover:text-[#527D9D]">
                          {getArticlesByTechSubcategory(cat.id).length} articles &rarr;
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>

                <Link
                  href="/tech-articles"
                  className="inline-flex items-center gap-2 font-heading text-xs uppercase tracking-[0.08em] font-bold text-[#527D9D] dark:text-[#7DAAC9] hover:underline w-fit"
                >
                  <span>Browse Tech Articles</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Destination 3: My Journey (Left Muted-Blue Accent Story Track) */}
              <div className="lg:col-span-5 rounded-[8px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] border-l-4 border-l-[#527D9D] p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-[#527D9D] dark:text-[#7DAAC9] block mb-4">
                    03 · My Journey
                  </span>
                  <h3 className="font-heading text-2xl font-extrabold text-[#283D50] dark:text-[#EAF2F8] mb-3">
                    Story-Driven Build Logs
                  </h3>
                  <p className="text-sm sm:text-base text-[#687A89] dark:text-[#9BB0C2] leading-[1.7] mb-5">
                    Personal notes on building this platform, testing AI workflows in daily editors, obstacles encountered, and lessons carried forward.
                  </p>

                  <div className="space-y-2.5 mb-6">
                    {journeyEntries.slice(0, 2).map((entry) => (
                      <Link
                        key={entry.slug}
                        href={`/my-journey/${entry.slug}`}
                        className="block p-3.5 rounded-[6px] bg-[#F4F9FD] dark:bg-[#0F1821] border border-[#DCE8F1] dark:border-[#24384A] hover:border-[#A9CCE5] transition-colors"
                      >
                        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#527D9D] dark:text-[#7DAAC9] block mb-0.5">
                          {entry.theme} · {entry.date}
                        </span>
                        <span className="font-heading text-sm font-bold text-[#283D50] dark:text-[#EAF2F8]">
                          {entry.title}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>

                <Link
                  href="/my-journey"
                  className="inline-flex items-center gap-2 font-heading text-xs uppercase tracking-[0.08em] font-bold text-[#283D50] dark:text-[#EAF2F8] hover:text-[#527D9D] transition-colors w-fit"
                >
                  <span>Read Personal Journey</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Destination 4: Open Study Library (/learn) */}
              <div className="lg:col-span-7 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#EAF3FA] dark:bg-[#13222F] p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="px-2.5 py-0.5 rounded-[4px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] font-mono text-[11px] uppercase tracking-[0.1em] font-semibold text-[#527D9D] dark:text-[#7DAAC9]">
                      04 · Study Library
                    </span>
                    <span className="font-mono text-xs text-[#687A89] dark:text-[#9BB0C2]">
                      {allSubjects.length} Study Subjects
                    </span>
                  </div>

                  <h3 className="font-heading text-2xl sm:text-[26px] font-extrabold text-[#283D50] dark:text-[#EAF2F8] mb-3">
                    Open Engineering &amp; CS Study Guides
                  </h3>
                  <p className="text-sm sm:text-base text-[#687A89] dark:text-[#9BB0C2] leading-[1.7] mb-5">
                    Multi-chapter curricula across cloud architecture, machine learning, web development, operating systems, databases, and engineering design.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
                    {featuredSubjects.map((subject) => (
                      <Link
                        key={subject.slug}
                        href={`/learn/${subject.slug}`}
                        className="p-4 rounded-[6px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] hover:border-[#A9CCE5] transition-colors"
                      >
                        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#527D9D] dark:text-[#7DAAC9] block mb-1">
                          {subject.domain}
                        </span>
                        <span className="font-heading text-sm font-bold text-[#283D50] dark:text-[#EAF2F8] leading-snug block">
                          {subject.shortTitle}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>

                <Link
                  href="/learn"
                  className="inline-flex items-center gap-2 font-heading text-xs uppercase tracking-[0.08em] font-bold text-[#527D9D] dark:text-[#7DAAC9] hover:underline w-fit"
                >
                  <span>Open Study Library</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 4. LATEST INSIGHTS (Two-Column Hairline Editorial Index on Pale Cloud Band) */}
        <section className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-5 mb-8 border-b border-[#DCE8F1] dark:border-[#24384A]">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#527D9D] dark:text-[#7DAAC9] font-semibold block mb-1.5">
                  03 / Latest Insights
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#283D50] dark:text-[#EAF2F8] tracking-[-0.02em]">
                  Recent Editorial Dispatches
                </h2>
              </div>
              <Link
                href="/tech-articles#articles"
                className="px-4 py-2 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] font-heading text-xs uppercase tracking-[0.08em] font-semibold text-[#283D50] dark:text-[#EAF2F8] hover:border-[#A9CCE5] hover:text-[#527D9D] mt-3 sm:mt-0 inline-flex items-center gap-1.5 transition-colors w-fit"
              >
                <span>View All Articles</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 divide-y lg:divide-y-0 border-b border-[#DCE8F1] dark:border-[#24384A]">
              {latestArticles.map((article) => (
                <article
                  key={article.slug}
                  className="group py-6 border-t border-[#DCE8F1] dark:border-[#24384A] first:border-t-0 lg:first:border-t lg:[&:nth-child(-n+2)]:border-t-0 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#687A89] dark:text-[#9BB0C2] mb-2.5">
                      <span className="px-2.5 py-0.5 rounded-[4px] bg-[#E5F1FA] dark:bg-[#172837] border border-[#DCE8F1] dark:border-[#24384A] text-[#527D9D] dark:text-[#7DAAC9] font-semibold">
                        {getTechSubcategory(article).label}
                      </span>
                      <span>
                        {article.publishedDate} · {article.readTime}
                      </span>
                    </div>

                    <h3 className="font-heading text-xl font-bold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] dark:group-hover:text-[#7DAAC9] transition-colors mb-2 leading-snug">
                      <Link href={`/articles/${article.slug}`}>{article.title}</Link>
                    </h3>

                    <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] leading-[1.68] line-clamp-2 mb-3">
                      {article.subtitle || article.excerpt}
                    </p>
                  </div>

                  <Link
                    href={`/articles/${article.slug}`}
                    className="font-heading text-xs font-bold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] dark:group-hover:text-[#7DAAC9] inline-flex items-center gap-1 transition-colors w-fit"
                  >
                    <span>Read essay</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. ABOUT DESIGN THE THOUGHT (Calm Powder Blue Band) */}
        <section className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#E5F1FA] dark:bg-[#172837]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#527D9D] dark:text-[#7DAAC9] font-semibold block mb-3">
                  04 / About This Publication
                </span>
                <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#283D50] dark:text-[#EAF2F8] leading-[1.15] tracking-[-0.02em] mb-4">
                  Built for Clarity in an Age of Rapid Technological Change.
                </h2>
                <p className="text-base sm:text-lg text-[#687A89] dark:text-[#9BB0C2] leading-[1.75] max-w-2xl mb-6">
                  Design The Thought exists to make complex ideas approachable without watering them down. From transformer architectures and practical developer tooling to open study notes and startup strategy, every page is written to reward careful reading.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/about"
                    className="px-5 py-2.5 rounded-[6px] bg-[#283D50] hover:bg-[#527D9D] dark:bg-[#527D9D] dark:hover:bg-[#7DAAC9] text-white font-heading text-xs uppercase tracking-[0.08em] font-bold transition-colors"
                  >
                    About Design The Thought
                  </Link>
                  <Link
                    href="/learn"
                    className="px-5 py-2.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] hover:border-[#A9CCE5] text-[#283D50] dark:text-[#EAF2F8] font-heading text-xs uppercase tracking-[0.08em] font-bold transition-colors"
                  >
                    Browse Study Library
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                <div className="p-5 rounded-[8px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A]">
                  <span className="font-heading text-3xl font-extrabold text-[#527D9D] dark:text-[#7DAAC9] block mb-1">
                    {editorialArticles.length}
                  </span>
                  <span className="font-heading text-xs font-semibold text-[#687A89] dark:text-[#9BB0C2]">
                    Long-Form Editorial Articles
                  </span>
                </div>
                <div className="p-5 rounded-[8px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A]">
                  <span className="font-heading text-3xl font-extrabold text-[#283D50] dark:text-[#EAF2F8] block mb-1">
                    18
                  </span>
                  <span className="font-heading text-xs font-semibold text-[#687A89] dark:text-[#9BB0C2]">
                    Multi-Chapter Study Subjects
                  </span>
                </div>
                <div className="p-5 rounded-[8px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A]">
                  <span className="font-heading text-3xl font-extrabold text-[#283D50] dark:text-[#EAF2F8] block mb-1">
                    {aiTools.length + aiBasics.length + guides.length}
                  </span>
                  <span className="font-heading text-xs font-semibold text-[#687A89] dark:text-[#9BB0C2]">
                    AI Tools, Primers &amp; Guides
                  </span>
                </div>
                <div className="p-5 rounded-[8px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A]">
                  <span className="font-heading text-3xl font-extrabold text-[#527D9D] dark:text-[#7DAAC9] block mb-1">
                    {journeyEntries.length}
                  </span>
                  <span className="font-heading text-xs font-semibold text-[#687A89] dark:text-[#9BB0C2]">
                    Personal Build Logs &amp; Notes
                  </span>
                </div>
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
