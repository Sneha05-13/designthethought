import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ChapterReadingView from "@/components/learn/ChapterReadingView";
import { RichContentBlocks, renderInlineFormatting } from "@/components/learn/RichText";
import NewsletterSignup from "@/components/editorial/NewsletterSignup";
import JsonLd, { buildArticleSchema, buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import {
  allSubjects,
  getSubjectBySlug,
  getChapterBySlug
} from "@/data/learn";
import {
  learnGuides,
  getGuideBySlug,
  getCategoryBySlug,
  getGuidesByCategory
} from "@/data/learnData";
import { siteConfig } from "@/lib/siteConfig";

export async function generateStaticParams() {
  const params: { category: string; slug: string }[] = [];

  // 1. All chapters across all subjects
  allSubjects.forEach((subject) => {
    subject.chapters.forEach((chapter) => {
      params.push({
        category: subject.slug,
        slug: chapter.slug,
      });
    });
  });

  // 2. All learn guides (for backward compatibility)
  learnGuides.forEach((guide) => {
    // Avoid duplicates if a guide slug matches a chapter
    if (!params.some((p) => p.category === guide.categorySlug && p.slug === guide.slug)) {
      params.push({
        category: guide.categorySlug,
        slug: guide.slug,
      });
    }
  });

  return params;
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ category: string; slug: string }>
}): Promise<Metadata> {
  const { category: catSlug, slug } = await params;

  // Check if it's a Subject Chapter first
  const chapter = getChapterBySlug(catSlug, slug);
  const subject = getSubjectBySlug(catSlug);

  if (chapter && subject) {
    const url = `${siteConfig.url}/learn/${subject.slug}/${chapter.slug}`;
    const ogImageUrl = `${siteConfig.url}/opengraph-image`;

    return {
      title: `${chapter.title} — ${subject.shortTitle} Ch. ${chapter.chapterNumber}`,
      description: chapter.summary || chapter.subtitle,
      alternates: {
        canonical: url,
      },
      openGraph: {
        title: `${chapter.title} | ${siteConfig.name} Learn`,
        description: chapter.summary || chapter.subtitle,
        url,
        type: "article",
        siteName: siteConfig.name,
        images: [
          {
            url: ogImageUrl,
            width: 1200,
            height: 630,
            alt: chapter.title,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: `${chapter.title} | ${siteConfig.name} Learn`,
        description: chapter.summary || chapter.subtitle,
        creator: siteConfig.twitterHandle,
        images: [ogImageUrl],
      },
    };
  }

  // Fallback to Guide
  const guide = getGuideBySlug(slug);
  if (!guide) return {};

  const url = `${siteConfig.url}/learn/${guide.categorySlug}/${guide.slug}`;
  const ogImageUrl = `${siteConfig.url}/opengraph-image`;

  return {
    title: `${guide.title} — Learn Guide`,
    description: guide.subtitle || guide.excerpt,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${guide.title} | ${siteConfig.name} Learn`,
      description: guide.subtitle || guide.excerpt,
      url,
      type: "article",
      siteName: siteConfig.name,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: guide.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${guide.title} | ${siteConfig.name} Learn`,
      description: guide.subtitle || guide.excerpt,
      creator: siteConfig.twitterHandle,
      images: [ogImageUrl],
    },
  };
}

export default async function LearnReadingPage({
  params
}: {
  params: Promise<{ category: string; slug: string }>
}) {
  const { category: catSlug, slug } = await params;

  // Case A: Subject Chapter
  const subject = getSubjectBySlug(catSlug);
  const chapter = getChapterBySlug(catSlug, slug);

  if (subject && chapter) {
    const chapterIndex = subject.chapters.findIndex((c) => c.slug === chapter.slug);
    const prevChapter = chapterIndex > 0 ? subject.chapters[chapterIndex - 1] : undefined;
    const nextChapter = chapterIndex < subject.chapters.length - 1 ? subject.chapters[chapterIndex + 1] : undefined;

    const breadcrumbsSchema = buildBreadcrumbSchema(
      [
        { name: "Home", url: "/" },
        { name: "Learn", url: "/learn" },
        { name: subject.title, url: `/learn/${subject.slug}` },
        { name: chapter.title, url: `/learn/${subject.slug}/${chapter.slug}` },
      ],
      siteConfig.url
    );

    const chapterUrl = `${siteConfig.url}/learn/${subject.slug}/${chapter.slug}`;
    const chapterSchema = buildArticleSchema({
      title: `${chapter.title} — ${subject.shortTitle}`,
      description: chapter.summary || chapter.subtitle,
      url: chapterUrl,
      publishedAt: "2026-10-01",
      authorName: siteConfig.name,
      category: subject.title,
      siteName: siteConfig.name,
      siteUrl: siteConfig.url,
    });

    return (
      <div className="min-h-screen flex flex-col bg-[#FAFAFA] dark:bg-[#0B0D13] text-[#12141A] dark:text-[#F3F4F6] transition-colors">
        <JsonLd data={[breadcrumbsSchema, chapterSchema]} />
        <Navbar />

        <main className="flex-1">
          <ChapterReadingView
            subject={subject}
            chapter={chapter}
            prevChapter={prevChapter}
            nextChapter={nextChapter}
          />
        </main>

        <Footer />
      </div>
    );
  }

  // Case B: Legacy Guide Reading View
  const guide = getGuideBySlug(slug);
  const category = getCategoryBySlug(catSlug);

  if (!guide || !category || guide.categorySlug !== category.slug) {
    notFound();
  }

  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "Learn", url: "/learn" },
      { name: category.title, url: `/learn/${category.slug}` },
      { name: guide.title, url: `/learn/${category.slug}/${guide.slug}` },
    ],
    siteConfig.url
  );

  const relatedGuides = getGuidesByCategory(category.slug)
    .filter((g) => g.slug !== guide.slug)
    .slice(0, 2);

  const guideSchema = buildArticleSchema({
    title: guide.title,
    description: guide.subtitle || guide.excerpt,
    url: `${siteConfig.url}/learn/${category.slug}/${guide.slug}`,
    publishedAt: guide.publishedDate,
    authorName: siteConfig.name,
    category: category.title,
    siteName: siteConfig.name,
    siteUrl: siteConfig.url,
  });

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] dark:bg-[#0B0D13] text-[#12141A] dark:text-[#F3F4F6] transition-colors">
      <JsonLd data={[breadcrumbsSchema, guideSchema]} />
      <Navbar />

      <main className="flex-1">

        {/* Guide Masthead */}
        <header className="pt-12 sm:pt-16 pb-12 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0E111A] transition-colors">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

            {/* Breadcrumb Navigation */}
            <nav className="flex items-center gap-2 text-2xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400 mb-6" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-neutral-900 dark:hover:text-white transition-colors">Home</Link>
              <span className="text-neutral-300 dark:text-neutral-700">/</span>
              <Link href="/learn" className="hover:text-neutral-900 dark:hover:text-white transition-colors">Learn</Link>
              <span className="text-neutral-300 dark:text-neutral-700">/</span>
              <Link href={`/learn/${category.slug}`} className="hover:text-neutral-900 dark:hover:text-white transition-colors">{category.shortTitle}</Link>
              <span className="text-neutral-300 dark:text-neutral-700">/</span>
              <span className="text-neutral-900 dark:text-neutral-100 font-bold truncate max-w-[200px]">{guide.title}</span>
            </nav>

            <div className="flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 bg-blue-600 dark:bg-blue-400" />
              <span className="text-2xs font-mono uppercase tracking-widest font-bold text-blue-600 dark:text-blue-400">
                {category.title} • Technical Guide
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-950 dark:text-white leading-[1.1] mb-5">
              {guide.title}
            </h1>

            <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed font-normal mb-6">
              {renderInlineFormatting(guide.subtitle)}
            </p>

            {/* Meta Strip */}
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-neutral-200/80 dark:border-neutral-800/80 text-xs font-mono text-neutral-500">
              <span className="px-2.5 py-1 border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200 font-semibold">
                {guide.level}
              </span>
              <span>•</span>
              <span>{guide.readTime}</span>
              <span>•</span>
              <span>Published {guide.publishedDate}</span>
            </div>

          </div>
        </header>

        {/* Guide Content Layout */}
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">

          {/* What You Will Learn Box */}
          <div className="mb-12 border border-neutral-200/90 dark:border-neutral-800/80 bg-white dark:bg-[#11141E] p-6 sm:p-8">
            <span className="text-2xs font-mono uppercase tracking-widest font-bold text-blue-600 dark:text-blue-400 block mb-3">
              Key Learning Objectives
            </span>
            <ul className="space-y-2.5 text-sm sm:text-base text-neutral-800 dark:text-neutral-200">
              {guide.whatYouWillLearn.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-blue-600 dark:text-blue-400 font-mono text-xs mt-1">✓</span>
                  <span>{renderInlineFormatting(item)}</span>
                </li>
              ))}
            </ul>

            {guide.prerequisites && (
              <div className="mt-6 pt-4 border-t border-neutral-100 dark:border-neutral-800/80 text-xs font-mono text-neutral-500">
                <strong>Prerequisites:</strong> {guide.prerequisites.join(" • ")}
              </div>
            )}
          </div>

          {/* Guide Sections */}
          <div className="space-y-12">
            {guide.sections.map((section, idx) => (
              <section key={section.id || idx} className="space-y-5">
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white tracking-tight pb-3 border-b border-neutral-200 dark:border-neutral-800">
                  {section.heading}
                </h2>

                <RichContentBlocks blocks={section.content} />

                {/* Code Snippet */}
                {section.codeSnippet && (
                  <div className="my-6 border border-neutral-200 dark:border-neutral-800 overflow-hidden bg-neutral-900 text-neutral-100">
                    <div className="flex items-center justify-between px-4 py-2 border-b border-neutral-800 bg-neutral-950 text-2xs font-mono text-neutral-400">
                      <span>{section.codeSnippet.language.toUpperCase()}</span>
                      {section.codeSnippet.caption && (
                        <span>{section.codeSnippet.caption}</span>
                      )}
                    </div>
                    <pre className="p-4 sm:p-5 overflow-x-auto text-xs sm:text-sm font-mono leading-relaxed">
                      <code>{section.codeSnippet.code}</code>
                    </pre>
                  </div>
                )}

                {/* Tips Callout */}
                {section.tips && (
                  <div className="p-5 border-l-2 border-blue-600 dark:border-blue-400 bg-blue-50/50 dark:bg-blue-950/20 my-6">
                    <span className="text-2xs font-mono uppercase tracking-widest font-bold text-blue-600 dark:text-blue-400 block mb-2">
                      Practical Best Practices
                    </span>
                    <ul className="space-y-2 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 font-sans">
                      {section.tips.map((tip, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-blue-600 font-mono text-xs mt-0.5">•</span>
                          <span>{renderInlineFormatting(tip)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Guide Footer & Related */}
          <div className="mt-16 pt-8 border-t border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              href={`/learn/${category.slug}`}
              className="text-xs font-mono uppercase tracking-wider font-bold text-neutral-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center gap-1.5"
            >
              <span>&larr;</span>
              <span>Back to {category.title} Syllabus</span>
            </Link>

            <Link
              href="/learn"
              className="text-xs font-mono uppercase tracking-wider font-bold text-neutral-500 hover:text-neutral-950 dark:hover:text-white transition-colors"
            >
              All Learning Tracks &rarr;
            </Link>
          </div>

          {/* Related Guides in this category */}
          {relatedGuides.length > 0 && (
            <div className="mt-14 pt-10 border-t border-neutral-200 dark:border-neutral-800">
              <span className="text-2xs font-mono uppercase tracking-widest font-bold text-neutral-500 block mb-4">
                Recommended Next Reads in {category.title}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedGuides.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/learn/${rel.categorySlug}/${rel.slug}`}
                    className="p-5 border border-neutral-200/90 dark:border-neutral-800/80 bg-white dark:bg-[#11141E] hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors"
                  >
                    <span className="text-2xs font-mono text-neutral-400 block mb-1">
                      {rel.level} • {rel.readTime}
                    </span>
                    <h3 className="font-serif text-lg font-bold text-neutral-950 dark:text-white">
                      {rel.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </div>
          )}

        </article>

        {/* Newsletter Section */}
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
