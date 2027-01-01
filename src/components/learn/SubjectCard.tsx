import React from "react";
import Link from "next/link";
import { LearnSubject } from "@/data/learn/types";
import { hasStandaloneChapterPages } from "@/data/learn";
import { renderInlineFormatting } from "@/components/learn/RichText";

interface SubjectCardProps {
  subject: LearnSubject;
  featured?: boolean;
}

export default function SubjectCard({ subject, featured = false }: SubjectCardProps) {
  const isPrimary = subject.badge === "Primary Guide" || featured;

  return (
    <article
      className={`group flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7 editorial-card ${
        isPrimary ? "border-t-2 border-t-[#2563EB]" : ""
      }`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 font-heading text-[11px] uppercase tracking-[0.08em] font-medium text-slate-600 dark:text-slate-400 mb-3">
          <span className="flex items-center gap-1.5 font-semibold text-[#2563EB] dark:text-blue-400">
            {subject.domain}
          </span>
          {subject.badge && (
            <span className="px-2.5 py-0.5 rounded-full border border-slate-200 dark:border-slate-800 bg-blue-50 dark:bg-blue-950/60 text-[10px] font-semibold text-slate-600 dark:text-slate-400">
              {subject.badge}
            </span>
          )}
        </div>

        <h3 className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 mb-2 group-hover:text-[#2563EB] dark:group-hover:text-blue-400 transition-colors leading-snug">
          <Link href={`/learn/${subject.slug}`}>{subject.title}</Link>
        </h3>

        <p className="text-sm text-slate-600 dark:text-slate-400 leading-[1.65] mb-4 font-normal">
          {renderInlineFormatting(subject.tagline || subject.description)}
        </p>

        <div className="pt-3 border-t border-slate-200 dark:border-slate-800 mb-4">
          <span className="font-heading text-[11px] uppercase tracking-[0.08em] font-semibold text-slate-600 dark:text-slate-400 block mb-2">
            What You Will Cover
          </span>
          <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
            {subject.whatYouWillLearn.slice(0, 3).map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-[#2563EB] dark:text-blue-400 text-[11px] mt-0.5">•</span>
                <span className="line-clamp-1">{renderInlineFormatting(item)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs font-heading">
        <span className="font-medium text-slate-600 dark:text-slate-400">
          {subject.totalChapters}{" "}
          {hasStandaloneChapterPages(subject.slug)
            ? subject.totalChapters === 1
              ? "Chapter"
              : "Chapters"
            : subject.totalChapters === 1
              ? "Section"
              : "Sections"}{" "}
          · {subject.estimatedPace.split("·")[0].split("•")[0].trim()}
        </span>
        <Link
          href={`/learn/${subject.slug}`}
          className="font-semibold text-slate-900 dark:text-slate-100 group-hover:text-[#2563EB] dark:group-hover:text-blue-400 flex items-center gap-1 transition-colors"
        >
          <span>Study Guide</span>
          <span>&rarr;</span>
        </Link>
      </div>
    </article>
  );
}
