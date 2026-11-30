import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LearnGuideCard from "@/components/learn/LearnGuideCard";
import NewsletterSignup from "@/components/editorial/NewsletterSignup";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import {
  learnCategories,
  getCategoryBySlug,
  getGuidesByCategory
} from "@/data/learnData";
import { siteConfig } from "@/lib/siteConfig";

export async function generateStaticParams() {
  return learnCategories.map((cat) => ({
    category: cat.slug,
  }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ category: string }>
}): Promise<Metadata> {
  const { category: categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);
  if (!category) return {};

  const url = `${siteConfig.url}/learn/${category.slug}`;
  const ogImageUrl = `${siteConfig.url}/opengraph-image`;

  return {
    title: `${category.title} — Practical Learning Track`,
    description: category.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${category.title} | ${siteConfig.name} Learn`,
      description: category.description,
      url,
      type: "website",
      siteName: siteConfig.name,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: category.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${category.title} | ${siteConfig.name} Learn`,
      description: category.description,
      creator: siteConfig.twitterHandle,
      images: [ogImageUrl],
    },
  };
}

export default async function LearnCategoryPage({
  params
}: {
  params: Promise<{ category: string }>
}) {
  const { category: categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);

  if (!category) {
    notFound();
  }

  const guides = getGuidesByCategory(category.slug);
  const otherCategories = learnCategories.filter((c) => c.slug !== category.slug);

  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "Learn", url: "/learn" },
      { name: category.title, url: `/learn/${category.slug}` },
    ],
    siteConfig.url
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] dark:bg-[#0B0D13] text-[#12141A] dark:text-[#F3F4F6] transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />

      <main className="flex-1">

        {/* Category Header Masthead */}
        <header className="pt-12 sm:pt-16 pb-12 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0E111A] transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            {/* Breadcrumb Navigation */}
            <nav className="flex items-center gap-2 text-2xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400 mb-6" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-neutral-900 dark:hover:text-white transition-colors">Dispatch</Link>
              <span className="text-neutral-300 dark:text-neutral-700">/</span>
              <Link href="/learn" className="hover:text-neutral-900 dark:hover:text-white transition-colors">Learn Library</Link>
              <span className="text-neutral-300 dark:text-neutral-700">/</span>
              <span className="text-neutral-900 dark:text-neutral-100 font-bold">{category.title}</span>
            </nav>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-neutral-200/80 dark:border-neutral-800/80">
              <div className="max-w-3xl">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-1.5 h-1.5 bg-blue-600 dark:bg-blue-400" />
                  <span className="text-2xs font-mono uppercase tracking-widest font-bold text-blue-600 dark:text-blue-400">
                    Curated Track • {category.kicker}
                  </span>
                </div>

                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-950 dark:text-white leading-[1.1] mb-5">
                  {category.title}
                </h1>

                <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed font-normal max-w-2xl">
                  {category.description}
                </p>
              </div>

              {/* Fast Stats */}
              <div className="flex flex-col gap-2 text-xs font-mono text-neutral-500 lg:text-right shrink-0">
                <div className="px-3 py-1.5 border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/40">
                  <span className="text-neutral-400 mr-2">Modules</span>
                  <strong className="text-neutral-900 dark:text-white">{category.topics.length} Syllabus Units</strong>
                </div>
                <div className="px-3 py-1.5 border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/40">
                  <span className="text-neutral-400 mr-2">Level</span>
                  <strong className="text-neutral-900 dark:text-white">Beginner to Intermediate</strong>
                </div>
              </div>
            </div>

            {/* Key Topics Strip */}
            <div className="pt-6 flex flex-wrap items-center gap-2">
              <span className="text-2xs font-mono uppercase tracking-widest text-neutral-400 mr-2">
                Curriculum Scope:
              </span>
              {category.keyTopics.map((topic, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/60 text-2xs font-mono text-neutral-700 dark:text-neutral-300"
                >
                  {topic}
                </span>
              ))}
            </div>

          </div>
        </header>

        {/* Section 1: Detailed Curriculum / Topic Breakdown */}
        <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="pb-4 mb-8 border-b border-neutral-200 dark:border-neutral-800">
            <span className="text-2xs font-mono uppercase tracking-widest font-bold text-neutral-500 dark:text-neutral-400 block mb-1">
              Structured Roadmap
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-950 dark:text-white tracking-tight">
              Curriculum Syllabus
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {category.topics.map((topic, idx) => (
              <div
                key={idx}
                className="border border-neutral-200/90 dark:border-neutral-800/80 bg-white dark:bg-[#11141E] p-6 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors"
              >
                <div className="flex items-center justify-between text-2xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400 mb-2">
                  <span className="font-bold text-blue-600 dark:text-blue-400">
                    Unit {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{topic.level}</span>
                </div>
                <h3 className="font-serif text-lg sm:text-xl font-bold text-neutral-950 dark:text-white mb-2">
                  {topic.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal mb-4">
                  {topic.description}
                </p>
                <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800/80 text-[11px] font-mono text-neutral-400">
                  Estimated Pace: <strong className="text-neutral-700 dark:text-neutral-300">{topic.estimatedTime}</strong>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 2: Tutorials & Deep Dives for this Category */}
        {guides.length > 0 && (
          <section className="py-16 sm:py-20 bg-white dark:bg-[#0E111A] border-t border-neutral-200 dark:border-neutral-800 transition-colors">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="pb-4 mb-8 border-b border-neutral-200 dark:border-neutral-800">
                <span className="text-2xs font-mono uppercase tracking-widest font-bold text-blue-600 dark:text-blue-400 block mb-1">
                  Practical Guides
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-950 dark:text-white tracking-tight">
                  Step-by-Step Tutorials
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {guides.map((guide) => (
                  <LearnGuideCard key={guide.slug} guide={guide} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Section 3: Explore Other Tracks */}
        <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="pb-4 mb-8 border-b border-neutral-200 dark:border-neutral-800">
            <span className="text-2xs font-mono uppercase tracking-widest font-bold text-neutral-500 dark:text-neutral-400 block mb-1">
              Cross-Disciplinary Learning
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white tracking-tight">
              Other Learning Tracks
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {otherCategories.map((other) => (
              <Link
                key={other.slug}
                href={`/learn/${other.slug}`}
                className="group border border-neutral-200/90 dark:border-neutral-800/80 bg-white dark:bg-[#11141E] p-6 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors"
              >
                <span className="text-2xs font-mono uppercase tracking-widest text-neutral-400 block mb-2">
                  {other.kicker}
                </span>
                <h3 className="font-serif text-lg font-bold text-neutral-950 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {other.title}
                </h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed line-clamp-2">
                  {other.subtitle}
                </p>
                <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800/80 text-xs font-mono text-neutral-900 dark:text-white font-bold group-hover:underline">
                  View Syllabus &rarr;
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Section 4: Newsletter */}
        <section className="py-16 sm:py-20 border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0E111A] transition-colors">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <NewsletterSignup />
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
