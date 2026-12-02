import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { renderInlineFormatting } from "@/components/learn/RichText";
import { siteConfig } from "@/lib/siteConfig";
import { aiTools } from "@/data/aiTools";
import { aiBasics } from "@/data/aiBasics";
import { allSubjects } from "@/data/learn";
import { journeyEntries } from "@/data/myJourneyData";
import { editorialArticles } from "@/data/editorialArticles";

export const metadata: Metadata = {
  title: {
    absolute: "Design The Thought — Artificial Intelligence, Technology & Personal Notes",
  },
  description:
    "Explore technology, understand artificial intelligence, and read honest notes on software, computing systems, and building in the age of AI.",
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    title: "Design The Thought — Stay Curious. Discover More.",
    description:
      "Explore technology, understand artificial intelligence, and read honest notes on software, computing systems, and building in the age of AI.",
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: "website",
  },
};

const TECH_HIGHLIGHTS: {
  slug: string;
  image: string;
  alt: string;
  label: string;
}[] = [
  {
    slug: "web-development",
    image: "/images/editorial/web-engineering.jpg",
    alt: "Minimalist laptop and wireframe sketchbooks on warm wood desk",
    label: "Web Development",
  },
  {
    slug: "cloud-computing",
    image: "/images/editorial/cloud-systems.jpg",
    alt: "High-performance cloud compute cluster racks",
    label: "Cloud & Infrastructure",
  },
  {
    slug: "cybersecurity",
    image: "/images/editorial/tech-workspace.jpg",
    alt: "Focused computer engineering workspace in soft daylight",
    label: "Cybersecurity",
  },
  {
    slug: "machine-learning",
    image: "/images/editorial/ai-frontier.jpg",
    alt: "Deep neural light structure against dark canvas",
    label: "Machine Learning",
  },
  {
    slug: "programming-languages",
    image: "/images/editorial/web-engineering.jpg",
    alt: "Laptop and design notebooks arranged cleanly",
    label: "Programming",
  },
  {
    slug: "software-engineering",
    image: "/images/editorial/emerging-tech.jpg",
    alt: "Atmospheric technical instrumentation and hardware craft",
    label: "Software Architecture",
  },
];

export default function HomePage() {
  const featuredArticle =
    editorialArticles.find(
      (a) => a.slug === "how-do-large-language-models-generate-responses"
    ) || editorialArticles[0];

  const featuredTools = aiTools.filter((t) => t.featured).slice(0, 4);
  const featuredBasics = aiBasics.slice(0, 3);

  const curatedTechSeries = TECH_HIGHLIGHTS.map((item) => {
    const subject = allSubjects.find((s) => s.slug === item.slug);
    return subject ? { ...item, subject } : null;
  }).filter((x): x is NonNullable<typeof x> => x !== null);

  const latestArticles = editorialArticles
    .filter((a) => a.slug !== featuredArticle?.slug)
    .slice(0, 6);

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
                <p className="font-heading text-xs uppercase tracking-[0.1em] text-[#C87550] font-medium mb-4">
                  Editorial Publication · AI, Technology &amp; Ideas
                </p>
                <h1 className="font-heading text-[42px] sm:text-[54px] lg:text-[62px] font-medium tracking-[-0.025em] text-[#252522] dark:text-[#F2EFE9] leading-[1.08] mb-6">
                  Stay Curious.
                  <br />
                  Discover More.
                </h1>
                <p className="text-base sm:text-lg text-[#77746D] dark:text-[#A6A299] leading-relaxed max-w-2xl mb-8">
                  Explore technology, understand artificial intelligence and discover ideas that inspire you to think differently.
                </p>
                <div className="flex flex-wrap items-center gap-3.5">
                  <Link
                    href="/ai-hub"
                    className="px-6 py-3 rounded-[4px] bg-[#252522] dark:bg-[#F2EFE9] text-[#F8F7F3] dark:text-[#141412] font-heading text-xs sm:text-sm font-medium hover:bg-[#C87550] dark:hover:bg-[#C87550] dark:hover:text-white transition-colors"
                  >
                    Explore AI Hub &rarr;
                  </Link>
                  <Link
                    href="/tech-articles"
                    className="px-6 py-3 rounded-[4px] border border-[#E7E3DB] dark:border-[#2B2924] bg-[#F8F7F3] dark:bg-[#141412] font-heading text-xs sm:text-sm font-medium text-[#252522] dark:text-[#F2EFE9] hover:border-[#C87550] transition-colors"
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
                  <span className="font-heading text-xs uppercase tracking-[0.08em] text-[#C87550] font-medium block mb-1">
                    Featured Essay
                  </span>
                  <h2 className="font-heading text-2xl sm:text-3xl font-medium text-[#252522] dark:text-[#F2EFE9]">
                    Editor&apos;s Pick
                  </h2>
                </div>
                <span className="font-heading text-xs text-[#77746D] dark:text-[#A6A299] hidden sm:inline">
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
                    <p className="font-heading text-xs uppercase tracking-[0.08em] text-[#C87550] font-medium mb-3">
                      {featuredArticle.category} · {featuredArticle.readTime}
                    </p>
                    <h3 className="font-heading text-2xl sm:text-3xl font-medium text-[#252522] dark:text-[#F2EFE9] leading-snug mb-4">
                      <Link
                        href={`/articles/${featuredArticle.slug}`}
                        className="hover:text-[#C87550] transition-colors"
                      >
                        {featuredArticle.title}
                      </Link>
                    </h3>
                    <p className="text-base text-[#77746D] dark:text-[#A6A299] leading-relaxed mb-6">
                      {featuredArticle.subtitle || featuredArticle.excerpt}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#E7E3DB] dark:border-[#2B2924] flex items-center justify-between">
                    <span className="text-xs text-[#77746D] dark:text-[#A6A299]">
                      By {featuredArticle.author.name}
                    </span>
                    <Link
                      href={`/articles/${featuredArticle.slug}`}
                      className="font-heading text-xs font-medium text-[#252522] dark:text-[#F2EFE9] hover:text-[#C87550] inline-flex items-center gap-1.5"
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
                <span className="font-heading text-xs uppercase tracking-[0.08em] text-[#C87550] font-medium block mb-1">
                  Artificial Intelligence
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-medium text-[#252522] dark:text-[#F2EFE9]">
                  Inside the AI Hub
                </h2>
              </div>
              <Link
                href="/ai-hub"
                className="font-heading text-xs font-medium text-[#252522] dark:text-[#F2EFE9] hover:text-[#C87550] mt-3 sm:mt-0"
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
                    <h3 className="font-heading text-xl font-medium text-[#252522] dark:text-[#F2EFE9] mb-2">
                      Plain-English AI Explanations &amp; Real Tools
                    </h3>
                    <p className="text-sm text-[#77746D] dark:text-[#A6A299] leading-relaxed mb-4">
                      Practical tool reviews, core concepts like LLMs, RAG, and AI agents explained without hype, plus step-by-step prompting guides.
                    </p>
                    <div className="flex flex-wrap gap-4 font-heading text-xs font-medium">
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
                  <span className="font-heading text-[11px] uppercase tracking-[0.08em] text-[#77746D] dark:text-[#A6A299] block mb-3">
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
                          <span className="font-heading text-sm font-medium text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors">
                            {topic.title}
                          </span>
                          <span className="text-[11px] text-[#77746D] shrink-0">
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
                        <span className="font-heading text-[11px] uppercase tracking-[0.08em] text-[#C87550] font-medium">
                          {tool.category}
                        </span>
                        <span className="text-[11px] px-2 py-0.5 rounded-[3px] bg-[#EEEAE2] dark:bg-[#24221E] text-[#77746D] dark:text-[#A6A299]">
                          {tool.pricing}
                        </span>
                      </div>
                      <h3 className="font-heading text-xl font-medium text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors mb-2">
                        <Link href={`/ai-hub/tools/${tool.slug}`}>{tool.name}</Link>
                      </h3>
                      <p className="text-sm text-[#77746D] dark:text-[#A6A299] leading-relaxed mb-4">
                        {tool.description}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-[#E7E3DB] dark:border-[#2B2924] flex items-center justify-between">
                      <span className="text-xs text-[#77746D] dark:text-[#A6A299] truncate max-w-[160px]">
                        {tool.bestFor.split(",")[0]}
                      </span>
                      <Link
                        href={`/ai-hub/tools/${tool.slug}`}
                        className="font-heading text-xs font-medium text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550]"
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
                <span className="font-heading text-xs uppercase tracking-[0.08em] text-[#C87550] font-medium block mb-1">
                  Computer Science &amp; Engineering
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-medium text-[#252522] dark:text-[#F2EFE9]">
                  Tech Articles &amp; Subject Guides
                </h2>
              </div>
              <Link
                href="/tech-articles"
                className="font-heading text-xs font-medium text-[#252522] dark:text-[#F2EFE9] hover:text-[#C87550] mt-3 sm:mt-0"
              >
                Explore all Tech Articles &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {curatedTechSeries.map(({ subject, image, alt, label }) => (
                <article
                  key={subject.slug}
                  className="group bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] overflow-hidden hover:border-[#C87550] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <Link
                      href={`/learn/${subject.slug}`}
                      className="block relative h-44 w-full bg-[#EEEAE2] dark:bg-[#24221E] overflow-hidden border-b border-[#E7E3DB] dark:border-[#2B2924]"
                    >
                      <Image
                        src={image}
                        alt={alt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                      />
                    </Link>

                    <div className="p-6 pb-4">
                      <div className="flex items-center justify-between font-heading text-[11px] uppercase tracking-[0.08em] text-[#77746D] dark:text-[#A6A299] mb-2.5">
                        <span className="text-[#C87550] font-medium">{label}</span>
                        <span>{subject.chapters.length} Chapters</span>
                      </div>
                      <h3 className="font-heading text-xl font-medium text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors mb-2 leading-snug">
                        <Link href={`/learn/${subject.slug}`}>{subject.shortTitle}</Link>
                      </h3>
                      <p className="text-sm text-[#77746D] dark:text-[#A6A299] leading-relaxed line-clamp-3">
                        {renderInlineFormatting(subject.tagline)}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-[#E7E3DB] dark:border-[#2B2924] flex items-center justify-between text-xs">
                    <span className="text-[#77746D] dark:text-[#A6A299]">
                      {subject.estimatedPace.split("•")[0].trim()}
                    </span>
                    <Link
                      href={`/learn/${subject.slug}`}
                      className="font-heading font-medium text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550]"
                    >
                      Read guide &rarr;
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. MY JOURNEY PREVIEW */}
        <section className="py-16 border-b border-[#E7E3DB] dark:border-[#2B2924] bg-[#FFFFFF] dark:bg-[#1B1A17]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-5 mb-10 border-b border-[#E7E3DB] dark:border-[#2B2924]">
              <div>
                <span className="font-heading text-xs uppercase tracking-[0.08em] text-[#C87550] font-medium block mb-1">
                  Personal &amp; Technical Notes
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-medium text-[#252522] dark:text-[#F2EFE9]">
                  My Journey
                </h2>
              </div>
              <Link
                href="/my-journey"
                className="font-heading text-xs font-medium text-[#252522] dark:text-[#F2EFE9] hover:text-[#C87550] mt-3 sm:mt-0"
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
                  <h3 className="font-heading text-xl font-medium text-[#252522] dark:text-[#F2EFE9] mb-2">
                    Reflections, Experiments &amp; Real Build Logs
                  </h3>
                  <p className="text-sm text-[#77746D] dark:text-[#A6A299] leading-relaxed">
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
                      <div className="flex items-center justify-between gap-2 font-heading text-[11px] uppercase tracking-[0.08em] text-[#77746D] dark:text-[#A6A299] mb-2.5">
                        <span className="text-[#C87550] font-medium">{entry.theme}</span>
                        <span>{entry.readTime}</span>
                      </div>
                      <h3 className="font-heading text-lg font-medium text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors mb-2 leading-snug">
                        <Link href={`/my-journey/${entry.slug}`}>{entry.title}</Link>
                      </h3>
                      <p className="text-sm text-[#77746D] dark:text-[#A6A299] leading-relaxed line-clamp-3">
                        {entry.subtitle}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#E7E3DB] dark:border-[#2B2924] flex items-center justify-between text-xs">
                      <span className="text-[#77746D] dark:text-[#A6A299]">{entry.date}</span>
                      <Link
                        href={`/my-journey/${entry.slug}`}
                        className="font-heading font-medium text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550]"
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
                <span className="font-heading text-xs uppercase tracking-[0.08em] text-[#C87550] font-medium block mb-1">
                  Editorial Archive
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-medium text-[#252522] dark:text-[#F2EFE9]">
                  Latest Articles
                </h2>
              </div>
              <Link
                href="/ai-tech"
                className="font-heading text-xs font-medium text-[#252522] dark:text-[#F2EFE9] hover:text-[#C87550] mt-3 sm:mt-0"
              >
                Browse full archive &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {latestArticles.map((article) => (
                <article
                  key={article.slug}
                  className="group bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] p-6 hover:border-[#C87550] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between font-heading text-[11px] uppercase tracking-[0.08em] text-[#77746D] dark:text-[#A6A299] mb-3">
                      <span className="text-[#C87550] font-medium">{article.category}</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="font-heading text-lg font-medium text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors mb-2 leading-snug">
                      <Link href={`/articles/${article.slug}`}>{article.title}</Link>
                    </h3>
                    <p className="text-sm text-[#77746D] dark:text-[#A6A299] leading-relaxed line-clamp-3">
                      {article.subtitle || article.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-[#E7E3DB] dark:border-[#2B2924] flex items-center justify-between text-xs">
                    <span className="text-[#77746D] dark:text-[#A6A299]">
                      {article.publishedDate}
                    </span>
                    <Link
                      href={`/articles/${article.slug}`}
                      className="font-heading font-medium text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550]"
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
