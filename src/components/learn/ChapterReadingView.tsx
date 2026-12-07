"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { LearnSubject, LearnChapter } from "@/data/learn/types";
import { RichContentBlocks, renderInlineFormatting } from "@/components/learn/RichText";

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
          className="h-full bg-[#2B4EFF] transition-all duration-100 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Chapter Masthead */}
      <header className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[34px] border border-[#BDC7D8] dark:border-[#242C40] bg-[#D4DBE6] dark:bg-[#111622] py-10 sm:py-14 shadow-[0_18px_50px_-24px_rgba(22,30,52,0.14)] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Breadcrumb Navigation */}
          <nav className="flex items-center gap-2 text-xs font-heading uppercase tracking-[0.08em] text-[#5E6270] dark:text-[#9BA1B4] mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[#161822] dark:hover:text-[#F5F6FA] transition-colors">Home</Link>
            <span className="text-[#DFE3EE] dark:text-[#252A3B]">/</span>
            <Link href="/tech-articles" className="hover:text-[#161822] dark:hover:text-[#F5F6FA] transition-colors">Tech Articles</Link>
            <span className="text-[#DFE3EE] dark:text-[#252A3B]">/</span>
            <Link href={`/learn/${subject.slug}`} className="hover:text-[#161822] dark:hover:text-[#F5F6FA] transition-colors">{subject.shortTitle}</Link>
            <span className="text-[#DFE3EE] dark:text-[#252A3B]">/</span>
            <span className="text-[#161822] dark:text-[#F5F6FA] font-medium truncate max-w-[240px]">
              Chapter {chapter.chapterNumber}
            </span>
          </nav>

          <div className="max-w-4xl">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-1.5 h-1.5 bg-[#2B4EFF]" />
              <span className="text-xs font-heading uppercase tracking-[0.08em] font-semibold text-[#2B4EFF]">
                {subject.shortTitle} · Chapter {chapter.chapterNumber}
              </span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-[#161822] dark:text-[#F5F6FA] leading-[1.15] mb-5">
              {chapter.title}
            </h1>

            <p className="text-base sm:text-lg text-[#5E6270] dark:text-[#9BA1B4] leading-[1.7] font-normal mb-6">
              {renderInlineFormatting(chapter.subtitle)}
            </p>

            {/* Meta Strip */}
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#DFE3EE] dark:border-[#252A3B] text-xs font-heading text-[#5E6270] dark:text-[#9BA1B4]">
              <span className="px-2.5 py-1 border border-[#DFE3EE] dark:border-[#252A3B] bg-[#F7F8FA] dark:bg-[#0E1016] text-[#161822] dark:text-[#F5F6FA] font-medium">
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
      <div className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#F5F7FB] dark:bg-[#131826] px-6 sm:px-10 lg:px-12 py-10 sm:py-14 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* Left Column: Sticky Table of Contents (Desktop 3 cols) */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24 space-y-6">
              <div className="p-5 border border-[#DFE3EE]/90 dark:border-[#252A3B]/80 bg-white dark:bg-[#151822]">
                <span className="text-2xs font-mono uppercase tracking-widest font-bold text-[#161822] dark:text-white block mb-3 pb-2 border-b border-neutral-100 dark:border-[#252A3B]">
                  Chapter Outline
                </span>
                <nav className="space-y-2 text-xs font-mono">
                  {chapter.sections.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="block text-[#5E6270] dark:text-[#9BA1B4] hover:text-blue-600 dark:hover:text-blue-400 transition-colors line-clamp-2"
                    >
                      {renderInlineFormatting(section.heading)}
                    </a>
                  ))}
                </nav>
              </div>

              {/* Subject Syllabus Shortcut */}
              <div className="p-4 border border-[#DFE3EE]/80 dark:border-[#252A3B]/80 bg-[#ECEFF5]/50 dark:bg-[#1D2130]/30 text-xs font-mono">
                <span className="text-neutral-400 block mb-1">Subject Master Guide</span>
                <Link
                  href={`/learn/${subject.slug}`}
                  className="font-bold text-[#161822] dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  &larr; View All {subject.totalChapters} Chapters
                </Link>
              </div>
            </div>
          </aside>

          {/* Right Column: Deep Chapter Body (9 cols) */}
          <main className="lg:col-span-9 max-w-3xl">

            {/* Mobile Chapter Outline */}
            <div className="lg:hidden mb-8 p-4 border border-[#DFE3EE]/90 dark:border-[#252A3B]/80 bg-white dark:bg-[#151822]">
              <span className="text-2xs font-mono uppercase tracking-widest font-bold text-[#7C8191] block mb-2.5">
                In This Chapter
              </span>
              <nav className="flex flex-col gap-1.5 text-xs font-mono">
                {chapter.sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="text-neutral-700 dark:text-[#9BA1B4] hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    {renderInlineFormatting(section.heading)}
                  </a>
                ))}
              </nav>
            </div>

            {/* Chapter Summary Box */}
            <div className="mb-10 p-6 border-l-2 border-[#2B4EFF] bg-[#ECEFF5]/60 dark:bg-[#151822] text-[#161822] dark:text-[#F5F6FA] text-base leading-[1.7]">
              <span className="text-xs font-heading uppercase tracking-[0.08em] font-semibold text-[#2B4EFF] block mb-2">
                What This Chapter Covers
              </span>
              <p>{renderInlineFormatting(chapter.summary)}</p>
            </div>

            {/* Chapter Sections */}
            <div className="space-y-14">
              {chapter.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-24 space-y-5">
                  <h2 className="font-heading text-2xl sm:text-[28px] font-bold text-[#161822] dark:text-[#F5F6FA] tracking-tight pb-3 border-b border-[#DFE3EE] dark:border-[#252A3B]">
                    {renderInlineFormatting(section.heading)}
                  </h2>

                  <RichContentBlocks blocks={section.content} />

                  {/* Visual Concept Diagram */}
                  {section.diagram && (
                    <figure className="my-8 border border-[#DFE3EE] dark:border-[#252A3B] bg-[#F7F8FA] dark:bg-[#151822] overflow-hidden">
                      {section.diagram.title && (
                        <div className="px-4 py-2.5 border-b border-[#DFE3EE] dark:border-[#252A3B] bg-[#FFFFFF] dark:bg-[#0E1016] text-xs font-mono font-medium uppercase tracking-wider text-[#5E6270] dark:text-[#9BA1B4]">
                          {section.diagram.title}
                        </div>
                      )}
                      <pre className="p-4 sm:p-5 overflow-x-auto text-xs sm:text-sm font-mono leading-relaxed text-[#161822] dark:text-[#F5F6FA]">
                        {section.diagram.content}
                      </pre>
                      {section.diagram.caption && (
                        <figcaption className="px-4 py-2 border-t border-[#DFE3EE] dark:border-[#252A3B] text-xs text-[#5E6270] dark:text-[#9BA1B4]">
                          {renderInlineFormatting(section.diagram.caption)}
                        </figcaption>
                      )}
                    </figure>
                  )}

                  {/* Formatted Comparison Table */}
                  {section.table && (
                    <div className="my-8 overflow-x-auto border border-[#DFE3EE] dark:border-[#252A3B]">
                      {section.table.title && (
                        <div className="px-4 py-3 bg-[#ECEFF5]/60 dark:bg-[#1D2130] border-b border-[#DFE3EE] dark:border-[#252A3B] font-heading font-medium text-sm text-[#161822] dark:text-[#F5F6FA]">
                          {renderInlineFormatting(section.table.title)}
                        </div>
                      )}
                      <table className="min-w-full divide-y divide-[#DFE3EE] dark:divide-[#252A3B] text-left text-xs sm:text-sm">
                        <thead className="bg-[#ECEFF5]/40 dark:bg-[#1D2130]/60 font-heading text-xs uppercase tracking-wider text-[#5E6270] dark:text-[#9BA1B4]">
                          <tr>
                            {section.table.headers.map((h, i) => (
                              <th key={i} className="px-4 py-3 font-medium">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#DFE3EE] dark:divide-[#252A3B] bg-[#FFFFFF] dark:bg-[#151822]">
                          {section.table.rows.map((row, rIdx) => (
                            <tr key={rIdx} className="hover:bg-[#F7F8FA] dark:hover:bg-[#0E1016]/50 transition-colors">
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className="px-4 py-3 text-[#161822]/90 dark:text-[#F5F6FA]/90 align-top leading-relaxed">
                                  {renderInlineFormatting(cell)}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Syntax-Highlighted Code Snippet */}
                  {section.codeSnippet && (
                    <div className="my-8 border border-[#DFE3EE] dark:border-[#252A3B] overflow-hidden bg-[#161822] text-neutral-100">
                      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 border-b border-[#252A3B] bg-neutral-900 text-2xs font-mono text-neutral-400">
                        <span>{section.codeSnippet.language.toUpperCase()}</span>
                        {section.codeSnippet.caption && (
                          <span>{renderInlineFormatting(section.codeSnippet.caption)}</span>
                        )}
                      </div>
                      <pre className="p-4 sm:p-5 overflow-x-auto text-xs sm:text-sm font-mono leading-relaxed">
                        <code>{section.codeSnippet.code}</code>
                      </pre>
                    </div>
                  )}

                  {/* Callout Box */}
                  {section.callout && (
                    <div className="my-8 p-5 border-l-2 border-[#2B4EFF] bg-[#ECEFF5]/60 dark:bg-[#151822]">
                      <span className="text-xs font-heading uppercase tracking-[0.08em] font-medium text-[#2B4EFF] block mb-1">
                        {renderInlineFormatting(section.callout.title)}
                      </span>
                      <p className="text-sm text-[#161822] dark:text-[#F5F6FA] leading-relaxed font-sans">
                        {renderInlineFormatting(section.callout.text)}
                      </p>
                    </div>
                  )}

                  {/* Quick Revision Takeaways */}
                  {section.keyTakeaways && section.keyTakeaways.length > 0 && (
                    <div className="my-8 p-5 border border-[#DFE3EE] dark:border-[#252A3B] bg-[#FFFFFF] dark:bg-[#151822]">
                      <span className="text-xs font-heading uppercase tracking-[0.08em] font-medium text-[#5E6270] dark:text-[#9BA1B4] block mb-3">
                        Quick Review Notes
                      </span>
                      <ul className="space-y-2 text-sm text-[#161822]/90 dark:text-[#F5F6FA]/90">
                        {section.keyTakeaways.map((item, kIdx) => (
                          <li key={kIdx} className="flex items-start gap-2.5">
                            <span className="text-[#2B4EFF] text-xs mt-1">•</span>
                            <span>{renderInlineFormatting(item)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* Chapter Navigation Controls (Previous & Next) */}
            <div className="mt-16 pt-8 border-t border-[#DFE3EE] dark:border-[#252A3B] grid grid-cols-1 sm:grid-cols-2 gap-4">
              {prevChapter ? (
                <Link
                  href={`/learn/${subject.slug}/${prevChapter.slug}`}
                  className="p-5 border border-[#DFE3EE] dark:border-[#252A3B] bg-[#FFFFFF] dark:bg-[#151822] hover:border-[#2B4EFF] transition-colors group flex flex-col justify-between"
                >
                  <span className="text-[11px] font-heading uppercase tracking-[0.08em] text-[#5E6270] block mb-1">
                    &larr; Previous Chapter {prevChapter.chapterNumber}
                  </span>
                  <span className="font-heading text-base font-medium text-[#161822] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] transition-colors">
                    {prevChapter.title}
                  </span>
                </Link>
              ) : (
                <div className="p-5 border border-dashed border-[#DFE3EE] dark:border-[#252A3B] text-xs font-heading text-[#5E6270] flex items-center">
                  Start of Syllabus ({subject.shortTitle})
                </div>
              )}

              {nextChapter ? (
                <Link
                  href={`/learn/${subject.slug}/${nextChapter.slug}`}
                  className="p-5 border border-[#DFE3EE] dark:border-[#252A3B] bg-[#FFFFFF] dark:bg-[#151822] hover:border-[#2B4EFF] transition-colors group flex flex-col justify-between text-left sm:text-right"
                >
                  <span className="text-[11px] font-heading uppercase tracking-[0.08em] text-[#5E6270] block mb-1">
                    Next Chapter {nextChapter.chapterNumber} &rarr;
                  </span>
                  <span className="font-heading text-base font-medium text-[#161822] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] transition-colors">
                    {nextChapter.title}
                  </span>
                </Link>
              ) : (
                <Link
                  href={`/learn/${subject.slug}`}
                  className="p-5 border border-[#DFE3EE] dark:border-[#252A3B] bg-[#FFFFFF] dark:bg-[#151822] hover:border-[#2B4EFF] transition-colors group flex flex-col justify-between text-left sm:text-right"
                >
                  <span className="text-[11px] font-heading uppercase tracking-[0.08em] text-[#5E6270] block mb-1">
                    Syllabus Completed &rarr;
                  </span>
                  <span className="font-heading text-base font-medium text-[#161822] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] transition-colors">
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
