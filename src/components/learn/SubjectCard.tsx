import React from "react";
import Link from "next/link";
import { LearnSubject } from "@/data/learn/types";
import { renderInlineFormatting } from "@/components/learn/RichText";

interface SubjectCardProps {
  subject: LearnSubject;
  featured?: boolean;
}

export default function SubjectCard({ subject, featured = false }: SubjectCardProps) {
  const isPrimary = subject.badge === "Primary Guide" || featured;

  return (
    <article className={`group flex flex-col justify-between border border-neutral-200/90 dark:border-neutral-800/80 bg-white dark:bg-[#11141E] p-6 sm:p-7 hover:border-neutral-400 dark:hover:border-neutral-600 transition-all duration-300 ${isPrimary ? "ring-1 ring-neutral-200/60 dark:ring-neutral-800/60" : ""}`}>
      <div>
        {/* Top Kicker & Domain */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-2xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400 mb-3">
          <span className="flex items-center gap-1.5 font-bold text-neutral-800 dark:text-neutral-200">
            <span className="w-1.5 h-1.5 bg-blue-600 dark:bg-blue-400" />
            {subject.domain}
          </span>
          {subject.badge && (
            <span className={`px-2 py-0.5 border text-[10px] font-bold ${
              subject.badge === "Primary Guide"
                ? "border-amber-300 dark:border-amber-700/60 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300"
                : "border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-300"
            }`}>
              {subject.badge}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="font-serif text-2xl font-bold tracking-tight text-neutral-950 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          <Link href={`/learn/${subject.slug}`}>
            {subject.title}
          </Link>
        </h3>

        {/* Tagline / Subtitle */}
        <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4 font-normal">
          {renderInlineFormatting(subject.tagline || subject.description)}
        </p>

        {/* Highlights / Learning Scope */}
        <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800/80 mb-4">
          <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block mb-2">
            What You Will Cover
          </span>
          <ul className="space-y-1.5 text-xs text-neutral-700 dark:text-neutral-300 font-sans">
            {subject.whatYouWillLearn.slice(0, 3).map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-blue-600 dark:text-blue-400 font-mono text-[11px] mt-0.5">✓</span>
                <span className="line-clamp-1">{renderInlineFormatting(item)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Footer Info */}
      <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800/80 flex items-center justify-between text-2xs font-mono">
        <span className="text-neutral-500">
          {subject.totalChapters} {subject.totalChapters === 1 ? "Chapter" : "Chapters"} • {subject.estimatedPace.split("•")[0].trim()}
        </span>
        <Link
          href={`/learn/${subject.slug}`}
          className="uppercase tracking-wider font-bold text-neutral-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 flex items-center gap-1 transition-colors"
        >
          <span>Study Guide</span>
          <span>&rarr;</span>
        </Link>
      </div>
    </article>
  );
}
