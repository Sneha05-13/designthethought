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
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#EAECF5] dark:bg-[#090C12] text-[#172033] dark:text-[#F5F6FA] transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />

      <main className="flex-1 w-full px-3 sm:px-6 lg:px-8 pt-4 pb-8 space-y-8">

        {/* Section 1: Subject Master Masthead */}
        <header className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[34px] border border-[#BDC7D8] dark:border-[#242C40] bg-[#D4DBE6] dark:bg-[#111622] py-10 sm:py-14 shadow-[0_18px_50px_-24px_rgba(22,30,52,0.14)] transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            {/* Breadcrumb Navigation */}
            <nav className="flex items-center gap-2 text-xs font-heading uppercase tracking-[0.08em] text-[#5E6270] dark:text-[#9BA1B4] mb-6" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-[#161822] dark:hover:text-[#F5F6FA] transition-colors">Home</Link>
              <span className="text-[#DFE3EE] dark:text-[#252A3B]">/</span>
              <Link href="/tech-articles" className="hover:text-[#161822] dark:hover:text-[#F5F6FA] transition-colors">Tech Articles</Link>
              <span className="text-[#DFE3EE] dark:text-[#252A3B]">/</span>
              <span className="text-[#161822] dark:text-[#F5F6FA] font-medium">{subject.shortTitle}</span>
            </nav>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#DFE3EE] dark:border-[#252A3B]">
              <div className="max-w-3xl">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-1.5 h-1.5 bg-[#2B4EFF]" />
                  <span className="text-xs font-heading uppercase tracking-[0.08em] font-medium text-[#2B4EFF]">
                    {subject.domain} · Study Guide
                  </span>
                  {subject.badge && (
                    <span className="text-[10px] font-heading uppercase px-2 py-0.5 border border-[#DFE3EE] dark:border-[#252A3B] bg-[#F7F8FA] dark:bg-[#0E1016] text-[#5E6270] dark:text-[#9BA1B4] font-medium ml-2">
                      {subject.badge}
                    </span>
                  )}
                </div>

                <h1 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-tight text-[#161822] dark:text-[#F5F6FA] leading-[1.15] mb-5">
                  {subject.title}
                </h1>

                <p className="text-base sm:text-lg text-[#5E6270] dark:text-[#9BA1B4] leading-[1.7] font-normal max-w-2xl">
                  {renderInlineFormatting(subject.description)}
                </p>
              </div>

              {/* Fast Stats Badge Stack */}
              <div className="flex flex-col gap-2 text-xs font-mono text-[#7C8191] lg:text-right shrink-0">
                <div className="px-3.5 py-2 border border-[#DFE3EE] dark:border-[#252A3B] bg-[#ECEFF5]/70 dark:bg-[#1D2130]/40">
                  <span className="text-neutral-400 mr-2">Scope</span>
                  <strong className="text-[#161822] dark:text-white">{subject.totalChapters} In-Depth Chapters</strong>
                </div>
                <div className="px-3.5 py-2 border border-[#DFE3EE] dark:border-[#252A3B] bg-[#ECEFF5]/70 dark:bg-[#1D2130]/40">
                  <span className="text-neutral-400 mr-2">Study Pace</span>
                  <strong className="text-[#161822] dark:text-white">{subject.estimatedPace}</strong>
                </div>
                <div className="px-3.5 py-2 border border-[#DFE3EE] dark:border-[#252A3B] bg-[#ECEFF5]/70 dark:bg-[#1D2130]/40">
                  <span className="text-neutral-400 mr-2">Access</span>
                  <strong className="text-[#161822] dark:text-white">Free &amp; Open Knowledge</strong>
                </div>
              </div>
            </div>

            {/* Jump Anchor Bar */}
            <div className="pt-6 flex flex-wrap items-center gap-2">
              <span className="text-2xs font-mono uppercase tracking-widest text-neutral-400 mr-2">
                Quick Navigation:
              </span>
              <a href="#chapters" className="px-3 py-1 border border-[#DFE3EE] dark:border-[#252A3B] bg-[#ECEFF5] dark:bg-[#1D2130] text-xs font-mono text-neutral-700 dark:text-[#9BA1B4] hover:border-neutral-900 dark:hover:border-neutral-100 transition-colors">
                Chapters Syllabus &darr;
              </a>
              <a href="#objectives" className="px-3 py-1 border border-[#DFE3EE] dark:border-[#252A3B] bg-[#ECEFF5] dark:bg-[#1D2130] text-xs font-mono text-neutral-700 dark:text-[#9BA1B4] hover:border-neutral-900 dark:hover:border-neutral-100 transition-colors">
                Learning Objectives &darr;
              </a>
              {subject.comparisons && subject.comparisons.length > 0 && (
                <a href="#comparisons" className="px-3 py-1 border border-[#DFE3EE] dark:border-[#252A3B] bg-[#ECEFF5] dark:bg-[#1D2130] text-xs font-mono text-neutral-700 dark:text-[#9BA1B4] hover:border-neutral-900 dark:hover:border-neutral-100 transition-colors">
                  Architectural Tables &darr;
                </a>
              )}
              {subject.exercises && subject.exercises.length > 0 && (
                <a href="#exercises" className="px-3 py-1 border border-[#DFE3EE] dark:border-[#252A3B] bg-[#ECEFF5] dark:bg-[#1D2130] text-xs font-mono text-neutral-700 dark:text-[#9BA1B4] hover:border-neutral-900 dark:hover:border-neutral-100 transition-colors">
                  Hands-on Exercises &darr;
                </a>
              )}
              {subject.faqs && subject.faqs.length > 0 && (
                <a href="#faqs" className="px-3 py-1 border border-[#DFE3EE] dark:border-[#252A3B] bg-[#ECEFF5] dark:bg-[#1D2130] text-xs font-mono text-neutral-700 dark:text-[#9BA1B4] hover:border-neutral-900 dark:hover:border-neutral-100 transition-colors">
                  Common FAQs &darr;
                </a>
              )}
            </div>

          </div>
        </header>

        {/* Section 2: What You Will Learn & Prerequisites */}
        <section id="objectives" className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#F5F7FB] dark:bg-[#131826] p-6 sm:p-10 lg:p-12 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

            {/* Learning Objectives (8 cols) */}
            <div className="lg:col-span-8">
              <div className="pb-3 mb-6 border-b border-[#DFE3EE] dark:border-[#252A3B]">
                <span className="text-xs font-heading uppercase tracking-[0.08em] font-semibold text-[#2B4EFF] block mb-1">
                  Core Competencies
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#161822] dark:text-[#F5F6FA] tracking-tight">
                  What You Will Learn
                </h2>
              </div>

              <div className="p-6 sm:p-8 border border-[#DFE3EE] dark:border-[#252A3B] bg-[#FFFFFF] dark:bg-[#151822]">
                <ul className="space-y-3.5">
                  {subject.whatYouWillLearn.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-[#161822]/95 dark:text-[#F5F6FA]/95 leading-[1.65]">
                      <span className="text-[#2B4EFF] font-mono text-xs mt-1">✓</span>
                      <span>{renderInlineFormatting(item)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Prerequisites & Foundations (4 cols) */}
            <div className="lg:col-span-4">
              <div className="pb-3 mb-6 border-b border-[#DFE3EE] dark:border-[#252A3B]">
                <span className="text-xs font-heading uppercase tracking-[0.08em] font-semibold text-[#5E6270] dark:text-[#9BA1B4] block mb-1">
                  Entry Requirements
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#161822] dark:text-[#F5F6FA] tracking-tight">
                  Prerequisites
                </h2>
              </div>

              <div className="p-6 border border-[#DFE3EE] dark:border-[#252A3B] bg-[#ECEFF5]/40 dark:bg-[#1D2130] space-y-4">
                <p className="text-xs text-[#5E6270] dark:text-[#9BA1B4] leading-[1.65]">
                  Before diving deep into this subject, you should have working familiarity with:
                </p>
                <ul className="space-y-2.5 text-xs text-[#161822]/95 dark:text-[#F5F6FA]/95">
                  {subject.prerequisites.map((prereq, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#2B4EFF] font-mono text-xs mt-0.5">•</span>
                      <span>{renderInlineFormatting(prereq)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </section>

        {/* Section 3: Real-World Industry Applications */}
        <section className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#FFFFFF] dark:bg-[#131826] py-10 sm:py-12 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)] transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="pb-4 mb-8 border-b border-[#DFE3EE] dark:border-[#252A3B]">
              <span className="text-xs font-heading uppercase tracking-[0.08em] font-semibold text-[#2B4EFF] block mb-1">
                Practical Relevance
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#161822] dark:text-[#F5F6FA] tracking-tight">
                Real-World Applications &amp; Industry Impact
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {subject.realWorldApplications.map((app, idx) => (
                <div
                  key={idx}
                  className="p-6 border border-[#DFE3EE] dark:border-[#252A3B] bg-[#F7F8FA] dark:bg-[#0E1016]"
                >
                  <span className="font-heading text-xs font-semibold text-[#2B4EFF] block mb-2">
                    Case Study 0{idx + 1}
                  </span>
                  <h3 className="font-heading text-lg font-semibold text-[#161822] dark:text-[#F5F6FA] mb-2">
                    {app.domain}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5E6270] dark:text-[#9BA1B4] leading-[1.65] font-normal">
                    {renderInlineFormatting(app.application)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: Chapter Syllabus Table of Contents */}
        <section id="chapters" className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#F5F7FB] dark:bg-[#131826] p-6 sm:p-10 lg:p-12 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-4 mb-8 border-b border-[#DFE3EE] dark:border-[#252A3B]">
            <div>
              <span className="text-xs font-heading uppercase tracking-[0.08em] font-semibold text-[#2B4EFF] block mb-1">
                Sequential Learning Path
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#161822] dark:text-[#F5F6FA] tracking-tight">
                Curriculum Chapters
              </h2>
            </div>
            <span className="text-xs font-heading font-medium text-[#5E6270] dark:text-[#9BA1B4] mt-2 sm:mt-0">
              {subject.chapters.length} Documented Chapters
            </span>
          </div>

          <div className="space-y-4">
            {subject.chapters.map((chapter) => (
              <article
                key={chapter.slug}
                className="group border border-[#DFE3EE] dark:border-[#252A3B] bg-[#FFFFFF] dark:bg-[#151822] p-6 sm:p-7 hover:border-[#2B4EFF] transition-colors"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="max-w-3xl">
                    <div className="flex items-center gap-3 text-xs font-heading uppercase tracking-[0.08em] font-medium text-[#5E6270] dark:text-[#9BA1B4] mb-2">
                      <span className="font-semibold text-[#2B4EFF]">
                        Chapter {chapter.chapterNumber}
                      </span>
                      <span>·</span>
                      <span>{chapter.difficulty}</span>
                      <span>·</span>
                      <span>{chapter.readTime}</span>
                    </div>

                    <h3 className="font-heading text-xl sm:text-2xl font-semibold text-[#161822] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] transition-colors mb-2">
                      <Link href={`/learn/${subject.slug}/${chapter.slug}`}>
                        {renderInlineFormatting(chapter.title)}
                      </Link>
                    </h3>

                    <p className="text-xs sm:text-sm text-[#5E6270] dark:text-[#9BA1B4] leading-[1.65] font-normal">
                      {renderInlineFormatting(chapter.summary)}
                    </p>
                  </div>

                  <div className="shrink-0">
                    <Link
                      href={`/learn/${subject.slug}/${chapter.slug}`}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl border border-[#DFE3EE] dark:border-[#252A3B] bg-[#F7F8FA] dark:bg-[#0E1016] text-xs font-heading font-semibold text-[#161822] dark:text-[#F5F6FA] hover:border-[#2B4EFF] hover:text-[#2B4EFF] transition-colors"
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
          <section id="comparisons" className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#FFFFFF] dark:bg-[#131826] py-10 sm:py-12 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)] transition-colors">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="pb-4 mb-8 border-b border-[#DFE3EE] dark:border-[#252A3B]">
                <span className="text-2xs font-mono uppercase tracking-widest font-bold text-purple-600 dark:text-purple-400 block mb-1">
                  Architectural Decision Models
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#161822] dark:text-white tracking-tight">
                  Key Technical Comparisons
                </h2>
              </div>

              <div className="space-y-10">
                {subject.comparisons.map((comp, idx) => (
                  <div key={idx} className="border border-[#DFE3EE]/90 dark:border-[#252A3B]/80 overflow-x-auto">
                    <div className="px-5 py-3.5 bg-[#ECEFF5] dark:bg-[#1D2130] border-b border-[#DFE3EE] dark:border-[#252A3B] font-heading font-bold text-base text-[#161822] dark:text-white">
                      {comp.title}
                    </div>
                    <table className="min-w-full divide-y divide-neutral-200 dark:divide-neutral-800 text-left text-xs sm:text-sm font-sans">
                      <thead className="bg-neutral-100/70 dark:bg-neutral-800/60 font-mono text-2xs uppercase tracking-wider text-[#5E6270] dark:text-[#9BA1B4]">
                        <tr>
                          {comp.headers.map((h, i) => (
                            <th key={i} className="px-5 py-3.5 font-semibold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800 bg-white dark:bg-[#151822]">
                        {comp.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-[#ECEFF5]/60 dark:hover:bg-neutral-900/40 transition-colors">
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className="px-5 py-3.5 text-neutral-700 dark:text-[#9BA1B4] align-top leading-relaxed">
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
          <section id="exercises" className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#F5F7FB] dark:bg-[#131826] p-6 sm:p-10 lg:p-12 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)]">
            <div className="pb-4 mb-8 border-b border-[#DFE3EE] dark:border-[#252A3B]">
              <span className="text-2xs font-mono uppercase tracking-widest font-bold text-amber-600 dark:text-amber-400 block mb-1">
                Hands-on Mastery
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#161822] dark:text-white tracking-tight">
                Practical Exercises &amp; Challenges
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {subject.exercises.map((ex, idx) => (
                <div
                  key={idx}
                  className="p-6 sm:p-8 border border-[#DFE3EE]/90 dark:border-[#252A3B]/80 bg-white dark:bg-[#151822] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-2xs font-mono uppercase tracking-widest text-[#7C8191] mb-2">
                      <span className="font-bold text-amber-600 dark:text-amber-400">Exercise 0{idx + 1}</span>
                      <span>{ex.difficulty}</span>
                    </div>

                    <h3 className="font-heading text-xl font-bold text-[#161822] dark:text-white mb-3">
                      {renderInlineFormatting(ex.title)}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#5E6270] dark:text-[#9BA1B4] leading-relaxed font-normal mb-5">
                      <strong>Objective:</strong> {renderInlineFormatting(ex.objective)}
                    </p>

                    <div className="space-y-2 mb-6">
                      <span className="text-2xs font-mono uppercase tracking-widest text-neutral-400 block">
                        Execution Steps:
                      </span>
                      <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm text-neutral-700 dark:text-[#9BA1B4] font-sans">
                        {ex.steps.map((step, sIdx) => (
                          <li key={sIdx}>{renderInlineFormatting(step)}</li>
                        ))}
                      </ol>
                    </div>
                  </div>

                  {ex.solutionHints && (
                    <div className="pt-4 border-t border-neutral-100 dark:border-[#252A3B]/80 text-xs font-mono text-[#7C8191]">
                      <strong className="text-[#2B4EFF]">Hint:</strong> {renderInlineFormatting(ex.solutionHints)}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Section 7: Common Pitfalls & FAQs */}
        {subject.faqs && subject.faqs.length > 0 && (
          <section id="faqs" className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#FFFFFF] dark:bg-[#131826] py-10 sm:py-12 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)] transition-colors">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="pb-4 mb-8 border-b border-[#DFE3EE] dark:border-[#252A3B]">
                <span className="text-2xs font-mono uppercase tracking-widest font-bold text-blue-600 dark:text-blue-400 block mb-1">
                  Common Obstacles
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#161822] dark:text-white tracking-tight">
                  Frequently Asked Questions
                </h2>
              </div>

              <div className="space-y-6">
                {subject.faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    className="p-6 border border-[#DFE3EE]/90 dark:border-[#252A3B]/80 bg-[#ECEFF5]/50 dark:bg-[#151822]"
                  >
                    <h3 className="font-heading text-lg sm:text-xl font-bold text-[#161822] dark:text-white mb-2">
                      {renderInlineFormatting(faq.question)}
                    </h3>
                    <p className="text-sm text-[#5E6270] dark:text-[#9BA1B4] leading-relaxed font-normal">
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
          <section className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#F5F7FB] dark:bg-[#131826] py-10 px-6 sm:px-10 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)] transition-colors">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="pb-3 mb-5 border-b border-[#DFE3EE] dark:border-[#252A3B]">
                <span className="text-2xs font-mono uppercase tracking-widest font-bold text-[#7C8191] block mb-1">
                  Trusted Reading
                </span>
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#161822] dark:text-white tracking-tight">
                  Official Docs &amp; Recommended References
                </h2>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                {subject.externalReferences.map((ref, idx) => (
                  <li
                    key={idx}
                    className="p-4 border border-[#DFE3EE]/90 dark:border-[#252A3B]/80 bg-white dark:bg-[#151822] flex items-center justify-between gap-3"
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
                      <span className="font-medium text-[#161822] dark:text-white">{ref.title}</span>
                    )}
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 border border-[#DFE3EE] dark:border-[#252A3B] bg-[#ECEFF5] dark:bg-[#1D2130] text-[#7C8191] shrink-0">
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
          <section className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#F5F7FB] dark:bg-[#131826] p-6 sm:p-10 lg:p-12 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)]">
            <div className="pb-4 mb-8 border-b border-[#DFE3EE] dark:border-[#252A3B]">
              <span className="text-2xs font-mono uppercase tracking-widest font-bold text-[#7C8191] block mb-1">
                Editorial Deep Dives
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#161822] dark:text-white tracking-tight">
                Related Technical Dispatches
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedArticles.map((art) => (
                <Link
                  key={art.slug}
                  href={`/articles/${art.slug}`}
                  className="p-6 border border-[#DFE3EE]/90 dark:border-[#252A3B]/80 bg-white dark:bg-[#151822] hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors group flex flex-col justify-between"
                >
                  <div>
                    <span className="text-2xs font-mono uppercase tracking-widest text-neutral-400 block mb-2">
                      {art.category} • {art.readTime}
                    </span>
                    <h3 className="font-heading text-xl font-bold text-[#161822] dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-2">
                      {art.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5E6270] dark:text-[#9BA1B4] line-clamp-2">
                      {art.subtitle || art.excerpt}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-[#252A3B]/80 text-xs font-mono text-[#161822] dark:text-white font-bold group-hover:underline">
                    Read Article &rarr;
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Section 9: Cross-Curricular Subjects */}
        <section className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#FFFFFF] dark:bg-[#131826] py-10 sm:py-12 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)] transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="pb-4 mb-8 border-b border-[#DFE3EE] dark:border-[#252A3B]">
              <span className="text-2xs font-mono uppercase tracking-widest font-bold text-[#7C8191] block mb-1">
                Expand Your Knowledge
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#161822] dark:text-white tracking-tight">
                Other Subjects in the Library
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {otherSubjects.map((other) => (
                <Link
                  key={other.slug}
                  href={`/learn/${other.slug}`}
                  className="group border border-[#DFE3EE]/90 dark:border-[#252A3B]/80 bg-[#ECEFF5]/50 dark:bg-[#151822] p-6 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors"
                >
                  <span className="text-2xs font-mono uppercase tracking-widest text-neutral-400 block mb-2">
                    {other.domain}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-[#161822] dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {other.title}
                  </h3>
                  <p className="text-xs text-[#5E6270] dark:text-[#9BA1B4] leading-relaxed line-clamp-2">
                    {other.tagline}
                  </p>
                  <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-[#252A3B]/80 text-xs font-mono text-[#161822] dark:text-white font-bold group-hover:underline">
                    Study Guide ({other.totalChapters} Ch.) &rarr;
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Section 10: Weekly Dispatch */}
        <NewsletterSignup />

      </main>

      <Footer />
    </div>
  );
}
