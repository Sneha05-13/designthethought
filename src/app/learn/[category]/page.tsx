import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import NewsletterSignup from "@/components/editorial/NewsletterSignup";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { renderInlineFormatting } from "@/components/learn/RichText";
import {
  allSubjects,
  getSubjectBySlug
} from "@/data/learn";
import { editorialArticles } from "@/data/editorialArticles";
import { siteConfig } from "@/lib/siteConfig";

export async function generateStaticParams() {
  return allSubjects.map((s) => ({
    category: s.slug,
  }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ category: string }>
}): Promise<Metadata> {
  const { category: slug } = await params;
  const subject = getSubjectBySlug(slug);
  if (!subject) return {};

  const url = `${siteConfig.url}/learn/${subject.slug}`;
  const ogImageUrl = `${siteConfig.url}/opengraph-image`;

  return {
    title: `${subject.title} — Technical Study Guide & Curriculum`,
    description: subject.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${subject.title} | ${siteConfig.name} Learn`,
      description: subject.description,
      url,
      type: "website",
      siteName: siteConfig.name,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: subject.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${subject.title} | ${siteConfig.name} Learn`,
      description: subject.description,
      creator: siteConfig.twitterHandle,
      images: [ogImageUrl],
    },
  };
}

export default async function LearnSubjectMasterPage({
  params
}: {
  params: Promise<{ category: string }>
}) {
  const { category: slug } = await params;
  const subject = getSubjectBySlug(slug);

  if (!subject) {
    notFound();
  }

  const otherSubjects = allSubjects
    .filter((s) => s.slug !== subject.slug)
    .slice(0, 4);

  // Link to existing published articles where applicable
  const relatedArticles = editorialArticles.filter((art) =>
    subject.relatedArticleSlugs?.includes(art.slug)
  );

  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "Learn", url: "/learn" },
      { name: subject.title, url: `/learn/${subject.slug}` },
    ],
    siteConfig.url
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] dark:bg-[#0B0D13] text-[#12141A] dark:text-[#F3F4F6] transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />

      <main className="flex-1">

        {/* Section 1: Subject Master Masthead */}
        <header className="pt-12 sm:pt-16 pb-12 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0E111A] transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            {/* Breadcrumb Navigation */}
            <nav className="flex items-center gap-2 text-2xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400 mb-6" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-neutral-900 dark:hover:text-white transition-colors">Home</Link>
              <span className="text-neutral-300 dark:text-neutral-700">/</span>
              <Link href="/learn" className="hover:text-neutral-900 dark:hover:text-white transition-colors">Learn Library</Link>
              <span className="text-neutral-300 dark:text-neutral-700">/</span>
              <span className="text-neutral-900 dark:text-neutral-100 font-bold">{subject.shortTitle}</span>
            </nav>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-neutral-200/80 dark:border-neutral-800/80">
              <div className="max-w-3xl">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-1.5 h-1.5 bg-blue-600 dark:bg-blue-400" />
                  <span className="text-2xs font-mono uppercase tracking-widest font-bold text-blue-600 dark:text-blue-400">
                    {subject.domain} • Study Guide
                  </span>
                  {subject.badge && (
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 font-bold ml-2">
                      {subject.badge}
                    </span>
                  )}
                </div>

                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-950 dark:text-white leading-[1.1] mb-5">
                  {subject.title}
                </h1>

                <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed font-normal max-w-2xl">
                  {renderInlineFormatting(subject.description)}
                </p>
              </div>

              {/* Fast Stats Badge Stack */}
              <div className="flex flex-col gap-2 text-xs font-mono text-neutral-500 lg:text-right shrink-0">
                <div className="px-3.5 py-2 border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/40">
                  <span className="text-neutral-400 mr-2">Scope</span>
                  <strong className="text-neutral-900 dark:text-white">{subject.totalChapters} In-Depth Chapters</strong>
                </div>
                <div className="px-3.5 py-2 border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/40">
                  <span className="text-neutral-400 mr-2">Study Pace</span>
                  <strong className="text-neutral-900 dark:text-white">{subject.estimatedPace}</strong>
                </div>
                <div className="px-3.5 py-2 border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/40">
                  <span className="text-neutral-400 mr-2">Access</span>
                  <strong className="text-neutral-900 dark:text-white">Free &amp; Open Knowledge</strong>
                </div>
              </div>
            </div>

            {/* Jump Anchor Bar */}
            <div className="pt-6 flex flex-wrap items-center gap-2">
              <span className="text-2xs font-mono uppercase tracking-widest text-neutral-400 mr-2">
                Quick Navigation:
              </span>
              <a href="#chapters" className="px-3 py-1 border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 text-xs font-mono text-neutral-700 dark:text-neutral-300 hover:border-neutral-900 dark:hover:border-neutral-100 transition-colors">
                Chapters Syllabus &darr;
              </a>
              <a href="#objectives" className="px-3 py-1 border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 text-xs font-mono text-neutral-700 dark:text-neutral-300 hover:border-neutral-900 dark:hover:border-neutral-100 transition-colors">
                Learning Objectives &darr;
              </a>
              {subject.comparisons && subject.comparisons.length > 0 && (
                <a href="#comparisons" className="px-3 py-1 border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 text-xs font-mono text-neutral-700 dark:text-neutral-300 hover:border-neutral-900 dark:hover:border-neutral-100 transition-colors">
                  Architectural Tables &darr;
                </a>
              )}
              {subject.exercises && subject.exercises.length > 0 && (
                <a href="#exercises" className="px-3 py-1 border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 text-xs font-mono text-neutral-700 dark:text-neutral-300 hover:border-neutral-900 dark:hover:border-neutral-100 transition-colors">
                  Hands-on Exercises &darr;
                </a>
              )}
              {subject.faqs && subject.faqs.length > 0 && (
                <a href="#faqs" className="px-3 py-1 border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 text-xs font-mono text-neutral-700 dark:text-neutral-300 hover:border-neutral-900 dark:hover:border-neutral-100 transition-colors">
                  Common FAQs &darr;
                </a>
              )}
            </div>

          </div>
        </header>

        {/* Section 2: What You Will Learn & Prerequisites */}
        <section id="objectives" className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

            {/* Learning Objectives (8 cols) */}
            <div className="lg:col-span-8">
              <div className="pb-3 mb-6 border-b border-neutral-200 dark:border-neutral-800">
                <span className="text-2xs font-mono uppercase tracking-widest font-bold text-blue-600 dark:text-blue-400 block mb-1">
                  Core Competencies
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white tracking-tight">
                  What You Will Learn
                </h2>
              </div>

              <div className="p-6 sm:p-8 border border-neutral-200/90 dark:border-neutral-800/80 bg-white dark:bg-[#11141E]">
                <ul className="space-y-3.5">
                  {subject.whatYouWillLearn.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-neutral-800 dark:text-neutral-200 leading-relaxed">
                      <span className="text-blue-600 dark:text-blue-400 font-mono text-xs mt-1">✓</span>
                      <span>{renderInlineFormatting(item)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Prerequisites & Foundations (4 cols) */}
            <div className="lg:col-span-4">
              <div className="pb-3 mb-6 border-b border-neutral-200 dark:border-neutral-800">
                <span className="text-2xs font-mono uppercase tracking-widest font-bold text-neutral-500 block mb-1">
                  Entry Requirements
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white tracking-tight">
                  Prerequisites
                </h2>
              </div>

              <div className="p-6 border border-neutral-200/90 dark:border-neutral-800/80 bg-neutral-50/60 dark:bg-neutral-900/40 space-y-4">
                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  Before diving deep into this subject, you should have working familiarity with:
                </p>
                <ul className="space-y-2.5 text-xs text-neutral-700 dark:text-neutral-300 font-sans">
                  {subject.prerequisites.map((prereq, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-neutral-400 font-mono text-xs mt-0.5">•</span>
                      <span>{renderInlineFormatting(prereq)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </section>

        {/* Section 3: Real-World Industry Applications */}
        <section className="py-16 sm:py-20 bg-white dark:bg-[#0E111A] border-t border-neutral-200 dark:border-neutral-800 transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="pb-4 mb-8 border-b border-neutral-200 dark:border-neutral-800">
              <span className="text-2xs font-mono uppercase tracking-widest font-bold text-emerald-600 dark:text-emerald-400 block mb-1">
                Practical Relevance
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-950 dark:text-white tracking-tight">
                Real-World Applications &amp; Industry Impact
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {subject.realWorldApplications.map((app, idx) => (
                <div
                  key={idx}
                  className="p-6 border border-neutral-200/90 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-[#11141E]"
                >
                  <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400 block mb-2">
                    CASE STUDY 0{idx + 1}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-neutral-950 dark:text-white mb-2">
                    {app.domain}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal">
                    {renderInlineFormatting(app.application)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: Chapter Syllabus Table of Contents */}
        <section id="chapters" className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-4 mb-8 border-b border-neutral-200 dark:border-neutral-800">
            <div>
              <span className="text-2xs font-mono uppercase tracking-widest font-bold text-blue-600 dark:text-blue-400 block mb-1">
                Sequential Learning Path
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-950 dark:text-white tracking-tight">
                Curriculum Chapters
              </h2>
            </div>
            <span className="text-xs font-mono text-neutral-400 mt-2 sm:mt-0">
              {subject.chapters.length} Documented Chapters
            </span>
          </div>

          <div className="space-y-4">
            {subject.chapters.map((chapter) => (
              <article
                key={chapter.slug}
                className="group border border-neutral-200/90 dark:border-neutral-800/80 bg-white dark:bg-[#11141E] p-6 sm:p-7 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="max-w-3xl">
                    <div className="flex items-center gap-3 text-2xs font-mono uppercase tracking-widest text-neutral-500 mb-2">
                      <span className="font-bold text-blue-600 dark:text-blue-400">
                        Chapter {chapter.chapterNumber}
                      </span>
                      <span>•</span>
                      <span>{chapter.difficulty}</span>
                      <span>•</span>
                      <span>{chapter.readTime}</span>
                    </div>

                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-neutral-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-2">
                      <Link href={`/learn/${subject.slug}/${chapter.slug}`}>
                        {renderInlineFormatting(chapter.title)}
                      </Link>
                    </h3>

                    <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal">
                      {renderInlineFormatting(chapter.summary)}
                    </p>
                  </div>

                  <div className="shrink-0">
                    <Link
                      href={`/learn/${subject.slug}/${chapter.slug}`}
                      className="inline-flex items-center gap-2 px-4 py-2 border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-900 text-xs font-mono uppercase tracking-wider font-bold text-neutral-900 dark:text-white hover:bg-neutral-950 hover:text-white hover:border-neutral-950 dark:hover:bg-neutral-100 dark:hover:text-neutral-950 transition-colors"
                    >
                      <span>Read Chapter</span>
                      <span>&rarr;</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Section 5: Architectural Comparisons & Tables */}
        {subject.comparisons && subject.comparisons.length > 0 && (
          <section id="comparisons" className="py-16 sm:py-20 bg-white dark:bg-[#0E111A] border-t border-neutral-200 dark:border-neutral-800 transition-colors">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="pb-4 mb-8 border-b border-neutral-200 dark:border-neutral-800">
                <span className="text-2xs font-mono uppercase tracking-widest font-bold text-purple-600 dark:text-purple-400 block mb-1">
                  Architectural Decision Models
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-950 dark:text-white tracking-tight">
                  Key Technical Comparisons
                </h2>
              </div>

              <div className="space-y-10">
                {subject.comparisons.map((comp, idx) => (
                  <div key={idx} className="border border-neutral-200/90 dark:border-neutral-800/80 overflow-x-auto">
                    <div className="px-5 py-3.5 bg-neutral-50 dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800 font-serif font-bold text-base text-neutral-950 dark:text-white">
                      {comp.title}
                    </div>
                    <table className="min-w-full divide-y divide-neutral-200 dark:divide-neutral-800 text-left text-xs sm:text-sm font-sans">
                      <thead className="bg-neutral-100/70 dark:bg-neutral-800/60 font-mono text-2xs uppercase tracking-wider text-neutral-600 dark:text-neutral-300">
                        <tr>
                          {comp.headers.map((h, i) => (
                            <th key={i} className="px-5 py-3.5 font-semibold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800 bg-white dark:bg-[#11141E]">
                        {comp.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-neutral-50/60 dark:hover:bg-neutral-900/40 transition-colors">
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className="px-5 py-3.5 text-neutral-700 dark:text-neutral-300 align-top leading-relaxed">
                                {renderInlineFormatting(cell)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Section 6: Practical Exercises & Project Ideas */}
        {subject.exercises && subject.exercises.length > 0 && (
          <section id="exercises" className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="pb-4 mb-8 border-b border-neutral-200 dark:border-neutral-800">
              <span className="text-2xs font-mono uppercase tracking-widest font-bold text-amber-600 dark:text-amber-400 block mb-1">
                Hands-on Mastery
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-950 dark:text-white tracking-tight">
                Practical Exercises &amp; Challenges
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {subject.exercises.map((ex, idx) => (
                <div
                  key={idx}
                  className="p-6 sm:p-8 border border-neutral-200/90 dark:border-neutral-800/80 bg-white dark:bg-[#11141E] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-2xs font-mono uppercase tracking-widest text-neutral-500 mb-2">
                      <span className="font-bold text-amber-600 dark:text-amber-400">Exercise 0{idx + 1}</span>
                      <span>{ex.difficulty}</span>
                    </div>

                    <h3 className="font-serif text-xl font-bold text-neutral-950 dark:text-white mb-3">
                      {renderInlineFormatting(ex.title)}
                    </h3>

                    <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal mb-5">
                      <strong>Objective:</strong> {renderInlineFormatting(ex.objective)}
                    </p>

                    <div className="space-y-2 mb-6">
                      <span className="text-2xs font-mono uppercase tracking-widest text-neutral-400 block">
                        Execution Steps:
                      </span>
                      <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 font-sans">
                        {ex.steps.map((step, sIdx) => (
                          <li key={sIdx}>{renderInlineFormatting(step)}</li>
                        ))}
                      </ol>
                    </div>
                  </div>

                  {ex.solutionHints && (
                    <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800/80 text-xs font-mono text-neutral-500">
                      💡 <strong>Hint:</strong> {renderInlineFormatting(ex.solutionHints)}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Section 7: Common Pitfalls & FAQs */}
        {subject.faqs && subject.faqs.length > 0 && (
          <section id="faqs" className="py-16 sm:py-20 bg-white dark:bg-[#0E111A] border-t border-neutral-200 dark:border-neutral-800 transition-colors">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="pb-4 mb-8 border-b border-neutral-200 dark:border-neutral-800">
                <span className="text-2xs font-mono uppercase tracking-widest font-bold text-blue-600 dark:text-blue-400 block mb-1">
                  Common Obstacles
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-950 dark:text-white tracking-tight">
                  Frequently Asked Questions
                </h2>
              </div>

              <div className="space-y-6">
                {subject.faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    className="p-6 border border-neutral-200/90 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-[#11141E]"
                  >
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-neutral-950 dark:text-white mb-2">
                      {renderInlineFormatting(faq.question)}
                    </h3>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal">
                      {renderInlineFormatting(faq.answer)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Section 7B: Trusted References & Official Docs */}
        {subject.externalReferences && subject.externalReferences.length > 0 && (
          <section className="py-12 border-t border-neutral-200 dark:border-neutral-800 bg-[#FAFAFA] dark:bg-[#0B0D13] transition-colors">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="pb-3 mb-5 border-b border-neutral-200 dark:border-neutral-800">
                <span className="text-2xs font-mono uppercase tracking-widest font-bold text-neutral-500 block mb-1">
                  Trusted Reading
                </span>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-neutral-950 dark:text-white tracking-tight">
                  Official Docs &amp; Recommended References
                </h2>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                {subject.externalReferences.map((ref, idx) => (
                  <li
                    key={idx}
                    className="p-4 border border-neutral-200/90 dark:border-neutral-800/80 bg-white dark:bg-[#11141E] flex items-center justify-between gap-3"
                  >
                    {ref.url ? (
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        {ref.title}
                      </a>
                    ) : (
                      <span className="font-medium text-neutral-900 dark:text-white">{ref.title}</span>
                    )}
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 text-neutral-500 shrink-0">
                      {ref.type}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* Section 8: Related Published Articles (Preserved URLs & Content) */}
        {relatedArticles.length > 0 && (
          <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="pb-4 mb-8 border-b border-neutral-200 dark:border-neutral-800">
              <span className="text-2xs font-mono uppercase tracking-widest font-bold text-neutral-500 block mb-1">
                Editorial Deep Dives
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white tracking-tight">
                Related Technical Dispatches
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedArticles.map((art) => (
                <Link
                  key={art.slug}
                  href={`/articles/${art.slug}`}
                  className="p-6 border border-neutral-200/90 dark:border-neutral-800/80 bg-white dark:bg-[#11141E] hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors group flex flex-col justify-between"
                >
                  <div>
                    <span className="text-2xs font-mono uppercase tracking-widest text-neutral-400 block mb-2">
                      {art.category} • {art.readTime}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-neutral-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-2">
                      {art.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2">
                      {art.subtitle || art.excerpt}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800/80 text-xs font-mono text-neutral-900 dark:text-white font-bold group-hover:underline">
                    Read Article &rarr;
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Section 9: Cross-Curricular Subjects */}
        <section className="py-16 sm:py-20 bg-white dark:bg-[#0E111A] border-t border-neutral-200 dark:border-neutral-800 transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="pb-4 mb-8 border-b border-neutral-200 dark:border-neutral-800">
              <span className="text-2xs font-mono uppercase tracking-widest font-bold text-neutral-500 block mb-1">
                Expand Your Knowledge
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white tracking-tight">
                Other Subjects in the Library
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {otherSubjects.map((other) => (
                <Link
                  key={other.slug}
                  href={`/learn/${other.slug}`}
                  className="group border border-neutral-200/90 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-[#11141E] p-6 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors"
                >
                  <span className="text-2xs font-mono uppercase tracking-widest text-neutral-400 block mb-2">
                    {other.domain}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-neutral-950 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {other.title}
                  </h3>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed line-clamp-2">
                    {other.tagline}
                  </p>
                  <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800/80 text-xs font-mono text-neutral-900 dark:text-white font-bold group-hover:underline">
                    Study Guide ({other.totalChapters} Ch.) &rarr;
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Section 10: Weekly Dispatch */}
        <section className="py-16 sm:py-20 border-t border-neutral-200 dark:border-neutral-800 bg-[#FAFAFA] dark:bg-[#0B0D13] transition-colors">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <NewsletterSignup />
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
