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
          className="h-full bg-blue-600 dark:bg-blue-400 transition-all duration-100 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Chapter Masthead */}
      <header className="pt-12 sm:pt-16 pb-12 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0E111A] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Breadcrumb Navigation */}
          <nav className="flex items-center gap-2 text-2xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400 mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-neutral-900 dark:hover:text-white transition-colors">Home</Link>
            <span className="text-neutral-300 dark:text-neutral-700">/</span>
            <Link href="/learn" className="hover:text-neutral-900 dark:hover:text-white transition-colors">Learn</Link>
            <span className="text-neutral-300 dark:text-neutral-700">/</span>
            <Link href={`/learn/${subject.slug}`} className="hover:text-neutral-900 dark:hover:text-white transition-colors">{subject.shortTitle}</Link>
            <span className="text-neutral-300 dark:text-neutral-700">/</span>
            <span className="text-neutral-900 dark:text-neutral-100 font-bold truncate max-w-[240px]">
              Chapter {chapter.chapterNumber}
            </span>
          </nav>

          <div className="max-w-4xl">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-1.5 h-1.5 bg-blue-600 dark:bg-blue-400" />
              <span className="text-2xs font-mono uppercase tracking-widest font-bold text-blue-600 dark:text-blue-400">
                {subject.shortTitle} • Chapter {chapter.chapterNumber}
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-950 dark:text-white leading-[1.1] mb-5">
              {chapter.title}
            </h1>

            <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed font-normal mb-6">
              {renderInlineFormatting(chapter.subtitle)}
            </p>

            {/* Meta Strip */}
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-neutral-200/80 dark:border-neutral-800/80 text-xs font-mono text-neutral-500">
              <span className="px-2.5 py-1 border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200 font-semibold">
                {chapter.difficulty}
              </span>
              <span>•</span>
              <span>{chapter.readTime}</span>
              <span>•</span>
              <span>Step-by-Step Guide</span>
            </div>
          </div>

        </div>
      </header>

      {/* Main Chapter Content Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* Left Column: Sticky Table of Contents (Desktop 3 cols) */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24 space-y-6">
              <div className="p-5 border border-neutral-200/90 dark:border-neutral-800/80 bg-white dark:bg-[#11141E]">
                <span className="text-2xs font-mono uppercase tracking-widest font-bold text-neutral-900 dark:text-white block mb-3 pb-2 border-b border-neutral-100 dark:border-neutral-800">
                  Chapter Outline
                </span>
                <nav className="space-y-2 text-xs font-mono">
                  {chapter.sections.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="block text-neutral-600 dark:text-neutral-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors line-clamp-2"
                    >
                      {renderInlineFormatting(section.heading)}
                    </a>
                  ))}
                </nav>
              </div>

              {/* Subject Syllabus Shortcut */}
              <div className="p-4 border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-neutral-900/30 text-xs font-mono">
                <span className="text-neutral-400 block mb-1">Subject Master Guide</span>
                <Link
                  href={`/learn/${subject.slug}`}
                  className="font-bold text-neutral-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  &larr; View All {subject.totalChapters} Chapters
                </Link>
              </div>
            </div>
          </aside>

          {/* Right Column: Deep Chapter Body (9 cols) */}
          <main className="lg:col-span-9 max-w-3xl">

            {/* Mobile Chapter Outline */}
            <div className="lg:hidden mb-8 p-4 border border-neutral-200/90 dark:border-neutral-800/80 bg-white dark:bg-[#11141E]">
              <span className="text-2xs font-mono uppercase tracking-widest font-bold text-neutral-500 block mb-2.5">
                In This Chapter
              </span>
              <nav className="flex flex-col gap-1.5 text-xs font-mono">
                {chapter.sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="text-neutral-700 dark:text-neutral-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    {renderInlineFormatting(section.heading)}
                  </a>
                ))}
              </nav>
            </div>

            {/* Chapter Summary Box */}
            <div className="mb-10 p-6 border-l-2 border-blue-600 dark:border-blue-400 bg-blue-50/40 dark:bg-blue-950/20 text-neutral-800 dark:text-neutral-200 text-base leading-relaxed">
              <span className="text-2xs font-mono uppercase tracking-widest font-bold text-blue-600 dark:text-blue-400 block mb-2">
                What This Chapter Covers
              </span>
              <p>{renderInlineFormatting(chapter.summary)}</p>
            </div>

            {/* Chapter Sections */}
            <div className="space-y-14">
              {chapter.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-24 space-y-5">
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white tracking-tight pb-3 border-b border-neutral-200 dark:border-neutral-800">
                    {renderInlineFormatting(section.heading)}
                  </h2>

                  <RichContentBlocks blocks={section.content} />

                  {/* Visual Concept Diagram */}
                  {section.diagram && (
                    <figure className="my-8 border border-neutral-200/90 dark:border-neutral-800/80 bg-neutral-50 dark:bg-[#0D1017] overflow-hidden">
                      {section.diagram.title && (
                        <div className="px-4 py-2.5 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#11141E] text-xs font-mono font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                          {section.diagram.title}
                        </div>
                      )}
                      <pre className="p-4 sm:p-5 overflow-x-auto text-xs sm:text-sm font-mono leading-relaxed text-neutral-800 dark:text-neutral-200">
                        {section.diagram.content}
                      </pre>
                      {section.diagram.caption && (
                        <figcaption className="px-4 py-2 border-t border-neutral-200/80 dark:border-neutral-800/80 text-xs text-neutral-500 dark:text-neutral-400">
                          {renderInlineFormatting(section.diagram.caption)}
                        </figcaption>
                      )}
                    </figure>
                  )}

                  {/* Formatted Comparison Table */}
                  {section.table && (
                    <div className="my-8 overflow-x-auto border border-neutral-200/90 dark:border-neutral-800/80">
                      {section.table.title && (
                        <div className="px-4 py-3 bg-neutral-50 dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800 font-serif font-bold text-sm text-neutral-900 dark:text-white">
                          {renderInlineFormatting(section.table.title)}
                        </div>
                      )}
                      <table className="min-w-full divide-y divide-neutral-200 dark:divide-neutral-800 text-left text-xs sm:text-sm">
                        <thead className="bg-neutral-100/70 dark:bg-neutral-800/60 font-mono text-2xs uppercase tracking-wider text-neutral-600 dark:text-neutral-300">
                          <tr>
                            {section.table.headers.map((h, i) => (
                              <th key={i} className="px-4 py-3 font-semibold">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800 bg-white dark:bg-[#11141E]">
                          {section.table.rows.map((row, rIdx) => (
                            <tr key={rIdx} className="hover:bg-neutral-50/60 dark:hover:bg-neutral-900/40 transition-colors">
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className="px-4 py-3 text-neutral-700 dark:text-neutral-300 align-top leading-relaxed">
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
                    <div className="my-8 border border-neutral-200 dark:border-neutral-800 overflow-hidden bg-neutral-950 text-neutral-100">
                      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 border-b border-neutral-800 bg-neutral-900 text-2xs font-mono text-neutral-400">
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
                    <div className="my-8 p-5 border-l-2 border-blue-600 dark:border-blue-400 bg-blue-50/40 dark:bg-blue-950/20">
                      <span className="text-2xs font-mono uppercase tracking-widest font-bold text-blue-600 dark:text-blue-400 block mb-1">
                        {renderInlineFormatting(section.callout.title)}
                      </span>
                      <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed font-sans">
                        {renderInlineFormatting(section.callout.text)}
                      </p>
                    </div>
                  )}

                  {/* Quick Revision Takeaways */}
                  {section.keyTakeaways && section.keyTakeaways.length > 0 && (
                    <div className="my-8 p-5 border border-neutral-200/90 dark:border-neutral-800/80 bg-neutral-50/70 dark:bg-[#11141E]">
                      <span className="text-2xs font-mono uppercase tracking-widest font-bold text-neutral-700 dark:text-neutral-300 block mb-3">
                        Quick Review Notes
                      </span>
                      <ul className="space-y-2 text-sm text-neutral-700 dark:text-neutral-300">
                        {section.keyTakeaways.map((item, kIdx) => (
                          <li key={kIdx} className="flex items-start gap-2.5">
                            <span className="text-blue-600 dark:text-blue-400 font-mono text-xs mt-1">✓</span>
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
            <div className="mt-16 pt-8 border-t border-neutral-200 dark:border-neutral-800 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {prevChapter ? (
                <Link
                  href={`/learn/${subject.slug}/${prevChapter.slug}`}
                  className="p-5 border border-neutral-200/90 dark:border-neutral-800/80 bg-white dark:bg-[#11141E] hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors group flex flex-col justify-between"
                >
                  <span className="text-2xs font-mono text-neutral-400 block mb-1">
                    &larr; Previous Chapter {prevChapter.chapterNumber}
                  </span>
                  <span className="font-serif text-base font-bold text-neutral-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {prevChapter.title}
                  </span>
                </Link>
              ) : (
                <div className="p-5 border border-dashed border-neutral-200 dark:border-neutral-800 text-xs font-mono text-neutral-400 flex items-center">
                  Start of Syllabus ({subject.shortTitle})
                </div>
              )}

              {nextChapter ? (
                <Link
                  href={`/learn/${subject.slug}/${nextChapter.slug}`}
                  className="p-5 border border-neutral-200/90 dark:border-neutral-800/80 bg-white dark:bg-[#11141E] hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors group flex flex-col justify-between text-left sm:text-right"
                >
                  <span className="text-2xs font-mono text-neutral-400 block mb-1">
                    Next Chapter {nextChapter.chapterNumber} &rarr;
                  </span>
                  <span className="font-serif text-base font-bold text-neutral-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {nextChapter.title}
                  </span>
                </Link>
              ) : (
                <Link
                  href={`/learn/${subject.slug}`}
                  className="p-5 border border-neutral-200/90 dark:border-neutral-800/80 bg-white dark:bg-[#11141E] hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors group flex flex-col justify-between text-left sm:text-right"
                >
                  <span className="text-2xs font-mono text-neutral-400 block mb-1">
                    Syllabus Completed &rarr;
                  </span>
                  <span className="font-serif text-base font-bold text-neutral-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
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
