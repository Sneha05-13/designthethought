import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { renderInlineFormatting } from "@/components/learn/RichText";
import ChapterSectionContent from "@/components/learn/ChapterSectionContent";
import {
  allSubjects,
  getSubjectBySlug,
  hasStandaloneChapterPages,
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

  const hasChapters = hasStandaloneChapterPages(subject.slug);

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

  const learningResourceSchema = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: subject.title,
    description: subject.description,
    url: siteConfig.getCanonicalUrl(`/learn/${subject.slug}`),
    learningResourceType: "Study Guide",
    educationalLevel: "Beginner to Intermediate",
    inLanguage: "en",
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
    hasPart: subject.chapters.map((chapter) => ({
      "@type": "LearningResource",
      name: chapter.title,
      url: hasChapters
        ? siteConfig.getCanonicalUrl(`/learn/${subject.slug}/${chapter.slug}`)
        : siteConfig.getCanonicalUrl(`/learn/${subject.slug}#${chapter.slug}`),
    })),
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#F4F9FD] dark:bg-[#0F1821] text-[#283D50] dark:text-[#EAF2F8] transition-colors">
      <JsonLd data={[breadcrumbsSchema, learningResourceSchema]} />
      <Navbar />

      <main className="flex-1 w-full">

        {/* Section 1: Subject Master Masthead */}
        <header className="w-full bg-[#F4F9FD] dark:bg-[#0F1821] py-12 sm:py-16 transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            {/* Breadcrumb Navigation */}
            <nav className="flex items-center gap-2 text-xs font-heading uppercase tracking-[0.08em] text-[#687A89] dark:text-[#9BB0C2] mb-6" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-[#283D50] dark:hover:text-[#EAF2F8] transition-colors">Home</Link>
              <span className="text-[#DCE8F1] dark:text-[#24384A]">/</span>
              <Link
                href="/learn"
                className="hover:text-[#283D50] dark:hover:text-[#EAF2F8] transition-colors"
              >
                Learn
              </Link>
              <span className="text-[#DCE8F1] dark:text-[#24384A]">/</span>
              <span className="text-[#283D50] dark:text-[#EAF2F8] font-medium">{subject.shortTitle}</span>
            </nav>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#DCE8F1] dark:border-[#24384A]">
              <div className="max-w-3xl">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-1.5 h-1.5 bg-[#527D9D]" />
                  <span className="text-xs font-heading uppercase tracking-[0.08em] font-medium text-[#527D9D]">
                    {subject.domain} · Study Guide
                  </span>
                  {subject.badge && (
                    <span className="text-[10px] font-heading uppercase px-2 py-0.5 border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] text-[#687A89] dark:text-[#9BB0C2] font-medium ml-2">
                      {subject.badge}
                    </span>
                  )}
                </div>

                <h1 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-tight text-[#283D50] dark:text-[#EAF2F8] leading-[1.15] mb-5">
                  {subject.title}
                </h1>

                <p className="text-base sm:text-lg text-[#687A89] dark:text-[#9BB0C2] leading-[1.7] font-normal max-w-2xl">
                  {renderInlineFormatting(subject.description)}
                </p>
              </div>

              {/* Fast Stats Badge Stack */}
              <div className="flex flex-col gap-2 text-xs font-mono text-[#687A89] lg:text-right shrink-0">
                <div className="px-3.5 py-2 border border-[#DCE8F1] dark:border-[#24384A] bg-[#E5F1FA]/70 dark:bg-[#172837]/40">
                  <span className="text-neutral-400 mr-2">Scope</span>
                  <strong className="text-[#283D50] dark:text-white">{subject.totalChapters} In-Depth Chapters</strong>
                </div>
                <div className="px-3.5 py-2 border border-[#DCE8F1] dark:border-[#24384A] bg-[#E5F1FA]/70 dark:bg-[#172837]/40">
                  <span className="text-neutral-400 mr-2">Reading &amp; Practice</span>
                  <strong className="text-[#283D50] dark:text-white">{subject.estimatedPace}</strong>
                </div>
                <div className="px-3.5 py-2 border border-[#DCE8F1] dark:border-[#24384A] bg-[#E5F1FA]/70 dark:bg-[#172837]/40">
                  <span className="text-neutral-400 mr-2">Access</span>
                  <strong className="text-[#283D50] dark:text-white">Free &amp; Open Knowledge</strong>
                </div>
              </div>
            </div>

            {/* Jump Anchor Bar */}
            <div className="pt-6 flex flex-wrap items-center gap-2">
              <span className="text-2xs font-mono uppercase tracking-widest text-neutral-400 mr-2">
                Quick Navigation:
              </span>
              <a href="#chapters" className="px-3 py-1 border border-[#DCE8F1] dark:border-[#24384A] bg-[#E5F1FA] dark:bg-[#172837] text-xs font-mono text-neutral-700 dark:text-[#9BB0C2] hover:border-neutral-900 dark:hover:border-neutral-100 transition-colors">
                Chapters Syllabus &darr;
              </a>
              <a href="#objectives" className="px-3 py-1 border border-[#DCE8F1] dark:border-[#24384A] bg-[#E5F1FA] dark:bg-[#172837] text-xs font-mono text-neutral-700 dark:text-[#9BB0C2] hover:border-neutral-900 dark:hover:border-neutral-100 transition-colors">
                Learning Objectives &darr;
              </a>
              {subject.comparisons && subject.comparisons.length > 0 && (
                <a href="#comparisons" className="px-3 py-1 border border-[#DCE8F1] dark:border-[#24384A] bg-[#E5F1FA] dark:bg-[#172837] text-xs font-mono text-neutral-700 dark:text-[#9BB0C2] hover:border-neutral-900 dark:hover:border-neutral-100 transition-colors">
                  Architectural Tables &darr;
                </a>
              )}
              {subject.exercises && subject.exercises.length > 0 && (
                <a href="#exercises" className="px-3 py-1 border border-[#DCE8F1] dark:border-[#24384A] bg-[#E5F1FA] dark:bg-[#172837] text-xs font-mono text-neutral-700 dark:text-[#9BB0C2] hover:border-neutral-900 dark:hover:border-neutral-100 transition-colors">
                  Hands-on Exercises &darr;
                </a>
              )}
              {subject.faqs && subject.faqs.length > 0 && (
                <a href="#faqs" className="px-3 py-1 border border-[#DCE8F1] dark:border-[#24384A] bg-[#E5F1FA] dark:bg-[#172837] text-xs font-mono text-neutral-700 dark:text-[#9BB0C2] hover:border-neutral-900 dark:hover:border-neutral-100 transition-colors">
                  Common FAQs &darr;
                </a>
              )}
            </div>

          </div>
        </header>

        {/* Section 2: What You Will Learn & Prerequisites */}
        <section id="objectives" className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

              {/* Learning Objectives (8 cols) */}
              <div className="lg:col-span-8">
                <div className="pb-3 mb-6 border-b border-[#DCE8F1] dark:border-[#24384A]">
                  <span className="text-xs font-heading uppercase tracking-[0.08em] font-semibold text-[#527D9D] block mb-1">
                    Core Competencies
                  </span>
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#283D50] dark:text-[#EAF2F8] tracking-tight">
                    What You Will Learn
                  </h2>
                </div>

                <div className="p-6 sm:p-8 border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C]">
                  <ul className="space-y-3.5">
                    {subject.whatYouWillLearn.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-[#283D50]/95 dark:text-[#EAF2F8]/95 leading-[1.65]">
                        <span className="text-[#527D9D] font-mono text-xs mt-1">✓</span>
                        <span>{renderInlineFormatting(item)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Prerequisites & Foundations (4 cols) */}
              <div className="lg:col-span-4">
                <div className="pb-3 mb-6 border-b border-[#DCE8F1] dark:border-[#24384A]">
                  <span className="text-xs font-heading uppercase tracking-[0.08em] font-semibold text-[#687A89] dark:text-[#9BB0C2] block mb-1">
                    Entry Requirements
                  </span>
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#283D50] dark:text-[#EAF2F8] tracking-tight">
                    Prerequisites
                  </h2>
                </div>

                <div className="p-6 border border-[#DCE8F1] dark:border-[#24384A] bg-[#E5F1FA]/40 dark:bg-[#172837] space-y-4">
                  <p className="text-xs text-[#687A89] dark:text-[#9BB0C2] leading-[1.65]">
                    Before diving deep into this subject, you should have working familiarity with:
                  </p>
                  <ul className="space-y-2.5 text-xs text-[#283D50]/95 dark:text-[#EAF2F8]/95">
                    {subject.prerequisites.map((prereq, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#527D9D] font-mono text-xs mt-0.5">•</span>
                        <span>{renderInlineFormatting(prereq)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Section 3: Real-World Industry Applications */}
        <section className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#EAF3FA] dark:bg-[#13222F] py-12 sm:py-16 transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="pb-4 mb-8 border-b border-[#DCE8F1] dark:border-[#24384A]">
              <span className="text-xs font-heading uppercase tracking-[0.08em] font-semibold text-[#527D9D] block mb-1">
                Practical Relevance
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#283D50] dark:text-[#EAF2F8] tracking-tight">
                Real-World Applications &amp; Industry Impact
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {subject.realWorldApplications.map((app, idx) => (
                <div
                  key={idx}
                  className="p-6 border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821]"
                >
                  <span className="font-heading text-xs font-semibold text-[#527D9D] block mb-2">
                    Case Study 0{idx + 1}
                  </span>
                  <h3 className="font-heading text-lg font-semibold text-[#283D50] dark:text-[#EAF2F8] mb-2">
                    {app.domain}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#687A89] dark:text-[#9BB0C2] leading-[1.65] font-normal">
                    {renderInlineFormatting(app.application)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: Curriculum Chapters (Standalone Links for Core Tracks / Full Consolidated Guide for Others) */}
        <section id="chapters" className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-4 mb-8 border-b border-[#DCE8F1] dark:border-[#24384A]">
              <div>
                <span className="text-xs font-heading uppercase tracking-[0.08em] font-semibold text-[#527D9D] block mb-1">
                  Sequential Learning Path
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#283D50] dark:text-[#EAF2F8] tracking-tight">
                  {hasChapters ? "Curriculum Chapters" : "Complete Study Guide"}
                </h2>
              </div>
              <span className="text-xs font-heading font-medium text-[#687A89] dark:text-[#9BB0C2] mt-2 sm:mt-0">
                {subject.chapters.length} {hasChapters ? "Documented Chapters" : "Connected Sections"}
              </span>
            </div>

            {hasChapters ? (
              <div className="space-y-4">
                {subject.chapters.map((chapter) => (
                  <article
                    key={chapter.slug}
                    className="group border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] p-6 sm:p-7 hover:border-[#527D9D] transition-colors"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                      <div className="max-w-3xl">
                        <div className="flex items-center gap-3 text-xs font-heading uppercase tracking-[0.08em] font-medium text-[#687A89] dark:text-[#9BB0C2] mb-2">
                          <span className="font-semibold text-[#527D9D]">
                            Chapter {chapter.chapterNumber}
                          </span>
                          <span>·</span>
                          <span>{chapter.difficulty}</span>
                          <span>·</span>
                          <span>{chapter.readTime}</span>
                        </div>

                        <h3 className="font-heading text-xl sm:text-2xl font-semibold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] transition-colors mb-2">
                          <Link href={`/learn/${subject.slug}/${chapter.slug}`}>
                            {renderInlineFormatting(chapter.title)}
                          </Link>
                        </h3>

                        <p className="text-xs sm:text-sm text-[#687A89] dark:text-[#9BB0C2] leading-[1.65] font-normal">
                          {renderInlineFormatting(chapter.summary)}
                        </p>
                      </div>

                      <div className="shrink-0">
                        <Link
                          href={`/learn/${subject.slug}/${chapter.slug}`}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] text-xs font-heading font-semibold text-[#283D50] dark:text-[#EAF2F8] hover:border-[#527D9D] hover:text-[#527D9D] transition-colors"
                        >
                          <span>Read Chapter</span>
                          <span>&rarr;</span>
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="space-y-12">
                {/* Quick Section Index */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {subject.chapters.map((chapter) => (
                    <a
                      key={chapter.slug}
                      href={`#${chapter.slug}`}
                      className="p-4 border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] hover:border-[#527D9D] transition-colors block"
                    >
                      <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#527D9D] font-bold block mb-1">
                        Part {chapter.chapterNumber} · {chapter.readTime}
                      </span>
                      <span className="font-heading text-sm font-bold text-[#283D50] dark:text-[#EAF2F8] line-clamp-2">
                        {renderInlineFormatting(chapter.title)}
                      </span>
                    </a>
                  ))}
                </div>

                {/* Full Consolidated Guide Sections */}
                <div className="space-y-16 max-w-4xl">
                  {subject.chapters.map((chapter) => (
                    <article
                      key={chapter.slug}
                      id={chapter.slug}
                      className="scroll-mt-24 pt-10 first:pt-0 border-t first:border-t-0 border-[#DCE8F1] dark:border-[#24384A]"
                    >
                      <div className="flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-[0.08em] text-[#687A89] dark:text-[#9BB0C2] mb-2">
                        <span className="font-bold text-[#527D9D]">
                          Part {chapter.chapterNumber}
                        </span>
                        <span>·</span>
                        <span>{chapter.difficulty}</span>
                        <span>·</span>
                        <span>{chapter.readTime}</span>
                      </div>

                      <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#283D50] dark:text-[#EAF2F8] tracking-tight mb-3">
                        {renderInlineFormatting(chapter.title)}
                      </h3>

                      <p className="text-base text-[#687A89] dark:text-[#9BB0C2] leading-[1.7] mb-8">
                        {renderInlineFormatting(chapter.summary)}
                      </p>

                      <div className="space-y-10">
                        {chapter.sections.map((section) => (
                          <div key={section.id} id={section.id} className="scroll-mt-24 space-y-4">
                            <h4 className="font-heading text-xl sm:text-2xl font-bold text-[#283D50] dark:text-[#EAF2F8] pb-2 border-b border-[#DCE8F1] dark:border-[#24384A]">
                              {renderInlineFormatting(section.heading)}
                            </h4>
                            <ChapterSectionContent section={section} />
                          </div>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Section 5: Architectural Comparisons & Tables */}
        {subject.comparisons && subject.comparisons.length > 0 && (
          <section id="comparisons" className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#EAF3FA] dark:bg-[#13222F] py-12 sm:py-16 transition-colors">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="pb-4 mb-8 border-b border-[#DCE8F1] dark:border-[#24384A]">
                <span className="text-2xs font-mono uppercase tracking-widest font-bold text-purple-600 dark:text-purple-400 block mb-1">
                  Architectural Decision Models
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#283D50] dark:text-white tracking-tight">
                  Key Technical Comparisons
                </h2>
              </div>

              <div className="space-y-10">
                {subject.comparisons.map((comp, idx) => (
                  <div key={idx} className="border border-[#DCE8F1]/90 dark:border-[#24384A]/80 overflow-x-auto">
                    <div className="px-5 py-3.5 bg-[#E5F1FA] dark:bg-[#172837] border-b border-[#DCE8F1] dark:border-[#24384A] font-heading font-bold text-base text-[#283D50] dark:text-white">
                      {comp.title}
                    </div>
                    <table className="min-w-full divide-y divide-neutral-200 dark:divide-neutral-800 text-left text-xs sm:text-sm font-sans">
                      <thead className="bg-neutral-100/70 dark:bg-neutral-800/60 font-mono text-2xs uppercase tracking-wider text-[#687A89] dark:text-[#9BB0C2]">
                        <tr>
                          {comp.headers.map((h, i) => (
                            <th key={i} className="px-5 py-3.5 font-semibold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800 bg-white dark:bg-[#15212C]">
                        {comp.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-[#E5F1FA]/60 dark:hover:bg-neutral-900/40 transition-colors">
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className="px-5 py-3.5 text-neutral-700 dark:text-[#9BB0C2] align-top leading-relaxed">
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
          <section id="exercises" className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
              <div className="pb-4 mb-8 border-b border-[#DCE8F1] dark:border-[#24384A]">
                <span className="text-2xs font-mono uppercase tracking-widest font-bold text-amber-600 dark:text-amber-400 block mb-1">
                  Hands-on Mastery
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#283D50] dark:text-white tracking-tight">
                  Practical Exercises &amp; Challenges
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {subject.exercises.map((ex, idx) => (
                  <div
                    key={idx}
                    className="p-6 sm:p-8 border border-[#DCE8F1]/90 dark:border-[#24384A]/80 bg-white dark:bg-[#15212C] flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between text-2xs font-mono uppercase tracking-widest text-[#687A89] mb-2">
                        <span className="font-bold text-amber-600 dark:text-amber-400">Exercise 0{idx + 1}</span>
                        <span>{ex.difficulty}</span>
                      </div>

                      <h3 className="font-heading text-xl font-bold text-[#283D50] dark:text-white mb-3">
                        {renderInlineFormatting(ex.title)}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#687A89] dark:text-[#9BB0C2] leading-relaxed font-normal mb-5">
                        <strong>Objective:</strong> {renderInlineFormatting(ex.objective)}
                      </p>

                      <div className="space-y-2 mb-6">
                        <span className="text-2xs font-mono uppercase tracking-widest text-neutral-400 block">
                          Execution Steps:
                        </span>
                        <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm text-neutral-700 dark:text-[#9BB0C2] font-sans">
                          {ex.steps.map((step, sIdx) => (
                            <li key={sIdx}>{renderInlineFormatting(step)}</li>
                          ))}
                        </ol>
                      </div>
                    </div>

                    {ex.solutionHints && (
                      <div className="pt-4 border-t border-neutral-100 dark:border-[#24384A]/80 text-xs font-mono text-[#687A89]">
                        <strong className="text-[#527D9D]">Hint:</strong> {renderInlineFormatting(ex.solutionHints)}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Section 7: Common Pitfalls & FAQs */}
        {subject.faqs && subject.faqs.length > 0 && (
          <section id="faqs" className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#EAF3FA] dark:bg-[#13222F] py-12 sm:py-16 transition-colors">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="pb-4 mb-8 border-b border-[#DCE8F1] dark:border-[#24384A]">
                <span className="text-2xs font-mono uppercase tracking-widest font-bold text-blue-600 dark:text-blue-400 block mb-1">
                  Common Obstacles
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#283D50] dark:text-white tracking-tight">
                  Frequently Asked Questions
                </h2>
              </div>

              <div className="space-y-6">
                {subject.faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    className="p-6 border border-[#DCE8F1]/90 dark:border-[#24384A]/80 bg-[#E5F1FA]/50 dark:bg-[#15212C]"
                  >
                    <h3 className="font-heading text-lg sm:text-xl font-bold text-[#283D50] dark:text-white mb-2">
                      {renderInlineFormatting(faq.question)}
                    </h3>
                    <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] leading-relaxed font-normal">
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
          <section className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] py-12 transition-colors">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="pb-3 mb-5 border-b border-[#DCE8F1] dark:border-[#24384A]">
                <span className="text-2xs font-mono uppercase tracking-widest font-bold text-[#687A89] block mb-1">
                  Trusted Reading
                </span>
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#283D50] dark:text-white tracking-tight">
                  Official Docs &amp; Recommended References
                </h2>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                {subject.externalReferences.map((ref, idx) => (
                  <li
                    key={idx}
                    className="p-4 border border-[#DCE8F1]/90 dark:border-[#24384A]/80 bg-white dark:bg-[#15212C] flex items-center justify-between gap-3"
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
                      <span className="font-medium text-[#283D50] dark:text-white">{ref.title}</span>
                    )}
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 border border-[#DCE8F1] dark:border-[#24384A] bg-[#E5F1FA] dark:bg-[#172837] text-[#687A89] shrink-0">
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
          <section className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
              <div className="pb-4 mb-8 border-b border-[#DCE8F1] dark:border-[#24384A]">
                <span className="text-2xs font-mono uppercase tracking-widest font-bold text-[#687A89] block mb-1">
                  Editorial Deep Dives
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#283D50] dark:text-white tracking-tight">
                  Related Technical Dispatches
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedArticles.map((art) => (
                  <Link
                    key={art.slug}
                    href={`/articles/${art.slug}`}
                    className="p-6 border border-[#DCE8F1]/90 dark:border-[#24384A]/80 bg-white dark:bg-[#15212C] hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors group flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-2xs font-mono uppercase tracking-widest text-neutral-400 block mb-2">
                        {art.category} • {art.readTime}
                      </span>
                      <h3 className="font-heading text-xl font-bold text-[#283D50] dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-2">
                        {art.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#687A89] dark:text-[#9BB0C2] line-clamp-2">
                        {art.subtitle || art.excerpt}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-[#24384A]/80 text-xs font-mono text-[#283D50] dark:text-white font-bold group-hover:underline">
                      Read Article &rarr;
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Section 9: Cross-Curricular Subjects */}
        <section className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#EAF3FA] dark:bg-[#13222F] py-12 sm:py-16 transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="pb-4 mb-8 border-b border-[#DCE8F1] dark:border-[#24384A]">
              <span className="text-2xs font-mono uppercase tracking-widest font-bold text-[#687A89] block mb-1">
                Expand Your Knowledge
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#283D50] dark:text-white tracking-tight">
                Other Subjects in the Library
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {otherSubjects.map((other) => (
                <Link
                  key={other.slug}
                  href={`/learn/${other.slug}`}
                  className="group border border-[#DCE8F1]/90 dark:border-[#24384A]/80 bg-[#E5F1FA]/50 dark:bg-[#15212C] p-6 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors"
                >
                  <span className="text-2xs font-mono uppercase tracking-widest text-neutral-400 block mb-2">
                    {other.domain}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-[#283D50] dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {other.title}
                  </h3>
                  <p className="text-xs text-[#687A89] dark:text-[#9BB0C2] leading-relaxed line-clamp-2">
                    {other.tagline}
                  </p>
                  <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-[#24384A]/80 text-xs font-mono text-[#283D50] dark:text-white font-bold group-hover:underline">
                    Study Guide ({other.totalChapters} {hasStandaloneChapterPages(other.slug) ? "Ch." : "Sections"}) &rarr;
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
