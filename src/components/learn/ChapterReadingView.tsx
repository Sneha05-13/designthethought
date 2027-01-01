"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { LearnSubject, LearnChapter } from "@/data/learn/types";
import { renderInlineFormatting } from "@/components/learn/RichText";
import ChapterSectionContent from "@/components/learn/ChapterSectionContent";

interface ChapterReadingViewProps {
  subject: LearnSubject;
  chapter: LearnChapter;
  prevChapter?: LearnChapter;
  nextChapter?: LearnChapter;
}

export default function ChapterReadingView({
  subject,
  chapter,
  prevChapter,
  nextChapter,
}: ChapterReadingViewProps) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (windowHeight > 0) {
        const progress = (totalScroll / windowHeight) * 100;
        setScrollProgress(Math.min(100, Math.max(0, progress)));
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Reading Progress Indicator Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-transparent">
        <div
          className="h-full bg-[#527D9D] transition-all duration-100 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Chapter Masthead */}
      <header className="w-full bg-slate-50/70 dark:bg-slate-950 py-12 sm:py-16 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Breadcrumb Navigation */}
          <nav className="flex items-center gap-2 text-xs font-heading uppercase tracking-[0.08em] text-slate-600 dark:text-slate-400 mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">Home</Link>
            <span className="text-[#DCE8F1] dark:text-[#24384A]">/</span>
            <Link
              href="/learn"
              className="hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              Learn
            </Link>
            <span className="text-[#DCE8F1] dark:text-[#24384A]">/</span>
            <Link href={`/learn/${subject.slug}`} className="hover:text-slate-900 dark:hover:text-white transition-colors">{subject.shortTitle}</Link>
            <span className="text-[#DCE8F1] dark:text-[#24384A]">/</span>
            <span className="text-slate-900 dark:text-slate-100 font-medium truncate max-w-[240px]">
              Chapter {chapter.chapterNumber}
            </span>
          </nav>

          <div className="max-w-4xl">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-1.5 h-1.5 bg-[#527D9D]" />
              <span className="text-xs font-heading uppercase tracking-[0.08em] font-semibold text-[#2563EB]">
                {subject.shortTitle} · Chapter {chapter.chapterNumber}
              </span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-slate-900 dark:text-slate-100 leading-[1.15] mb-5">
              {chapter.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-[1.7] font-normal mb-6">
              {renderInlineFormatting(chapter.subtitle)}
            </p>

            {/* Meta Strip */}
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-200 dark:border-slate-800 text-xs font-heading text-slate-600 dark:text-slate-400">
              <span className="px-2.5 py-1 border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-medium">
                {chapter.difficulty}
              </span>
              <span>·</span>
              <span>{chapter.readTime}</span>
              <span>·</span>
              <span>Step-by-Step Guide</span>
            </div>
          </div>

        </div>
      </header>

      {/* Main Chapter Content Layout */}
      <div className="w-full border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* Left Column: Sticky Table of Contents (Desktop 3 cols) */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24 space-y-6">
              <div className="p-5 border border-slate-200/90 dark:border-slate-800/80 bg-white dark:bg-slate-900">
                <span className="text-2xs font-mono uppercase tracking-widest font-bold text-slate-900 dark:text-white block mb-3 pb-2 border-b border-neutral-100 dark:border-slate-800">
                  Chapter Outline
                </span>
                <nav className="space-y-2 text-xs font-mono">
                  {chapter.sections.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="block text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors line-clamp-2"
                    >
                      {renderInlineFormatting(section.heading)}
                    </a>
                  ))}
                </nav>
              </div>

              {/* Subject Syllabus Shortcut */}
              <div className="p-4 border border-slate-200/80 dark:border-slate-800/80 bg-blue-50/50 dark:bg-blue-950/60/30 text-xs font-mono">
                <span className="text-neutral-400 block mb-1">Subject Master Guide</span>
                <Link
                  href={`/learn/${subject.slug}`}
                  className="font-bold text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  &larr; View All {subject.totalChapters} Chapters
                </Link>
              </div>
            </div>
          </aside>

          {/* Right Column: Deep Chapter Body (9 cols) */}
          <main className="lg:col-span-9 max-w-3xl">

            {/* Mobile Chapter Outline */}
            <div className="lg:hidden mb-8 p-4 border border-slate-200/90 dark:border-slate-800/80 bg-white dark:bg-slate-900">
              <span className="text-2xs font-mono uppercase tracking-widest font-bold text-slate-600 block mb-2.5">
                In This Chapter
              </span>
              <nav className="flex flex-col gap-1.5 text-xs font-mono">
                {chapter.sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="text-neutral-700 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    {renderInlineFormatting(section.heading)}
                  </a>
                ))}
              </nav>
            </div>

            {/* Chapter Summary Box */}
            <div className="mb-10 p-6 border-l-2 border-[#2563EB] bg-blue-50/60 dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-base leading-[1.7]">
              <span className="text-xs font-heading uppercase tracking-[0.08em] font-semibold text-[#2563EB] block mb-2">
                What This Chapter Covers
              </span>
              <p>{renderInlineFormatting(chapter.summary)}</p>
            </div>

            {/* Chapter Sections */}
            <div className="space-y-14">
              {chapter.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-24 space-y-5">
                  <h2 className="font-heading text-2xl sm:text-[28px] font-bold text-slate-900 dark:text-slate-100 tracking-tight pb-3 border-b border-slate-200 dark:border-slate-800">
                    {renderInlineFormatting(section.heading)}
                  </h2>

                  <ChapterSectionContent section={section} />
                </section>
              ))}
            </div>

            {/* Chapter Navigation Controls (Previous & Next) */}
            <div className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {prevChapter ? (
                <Link
                  href={`/learn/${subject.slug}/${prevChapter.slug}`}
                  className="p-5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-[#2563EB] transition-colors group flex flex-col justify-between"
                >
                  <span className="text-[11px] font-heading uppercase tracking-[0.08em] text-slate-600 block mb-1">
                    &larr; Previous Chapter {prevChapter.chapterNumber}
                  </span>
                  <span className="font-heading text-base font-medium text-slate-900 dark:text-slate-100 group-hover:text-[#2563EB] transition-colors">
                    {prevChapter.title}
                  </span>
                </Link>
              ) : (
                <div className="p-5 border border-dashed border-slate-200 dark:border-slate-800 text-xs font-heading text-slate-600 flex items-center">
                  Start of Syllabus ({subject.shortTitle})
                </div>
              )}

              {nextChapter ? (
                <Link
                  href={`/learn/${subject.slug}/${nextChapter.slug}`}
                  className="p-5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-[#2563EB] transition-colors group flex flex-col justify-between text-left sm:text-right"
                >
                  <span className="text-[11px] font-heading uppercase tracking-[0.08em] text-slate-600 block mb-1">
                    Next Chapter {nextChapter.chapterNumber} &rarr;
                  </span>
                  <span className="font-heading text-base font-medium text-slate-900 dark:text-slate-100 group-hover:text-[#2563EB] transition-colors">
                    {nextChapter.title}
                  </span>
                </Link>
              ) : (
                <Link
                  href={`/learn/${subject.slug}`}
                  className="p-5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-[#2563EB] transition-colors group flex flex-col justify-between text-left sm:text-right"
                >
                  <span className="text-[11px] font-heading uppercase tracking-[0.08em] text-slate-600 block mb-1">
                    Syllabus Completed &rarr;
                  </span>
                  <span className="font-heading text-base font-medium text-slate-900 dark:text-slate-100 group-hover:text-[#2563EB] transition-colors">
                    Review {subject.shortTitle} Master Syllabus
                  </span>
                </Link>
              )}
            </div>

          </main>
        </div>
      </div>
    </>
  );
}
