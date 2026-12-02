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
    <article
      className={`group flex flex-col justify-between border border-[#E7E3DB] dark:border-[#2B2924] bg-[#FFFFFF] dark:bg-[#1B1A17] p-6 sm:p-7 hover:border-[#C87550] transition-colors ${
        isPrimary ? "border-t-2 border-t-[#C87550]" : ""
      }`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 font-heading text-[11px] uppercase tracking-[0.08em] font-medium text-[#5E5B54] dark:text-[#B5B1A8] mb-3">
          <span className="flex items-center gap-1.5 font-semibold text-[#C87550]">
            {subject.domain}
          </span>
          {subject.badge && (
            <span className="px-2 py-0.5 border border-[#E7E3DB] dark:border-[#2B2924] bg-[#F8F7F3] dark:bg-[#141412] text-[10px] font-semibold text-[#5E5B54] dark:text-[#B5B1A8]">
              {subject.badge}
            </span>
          )}
        </div>

        <h3 className="font-heading text-xl sm:text-2xl font-semibold tracking-tight text-[#252522] dark:text-[#F2EFE9] mb-2 group-hover:text-[#C87550] transition-colors leading-snug">
          <Link href={`/learn/${subject.slug}`}>
            {subject.title}
          </Link>
        </h3>

        <p className="text-sm text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.65] mb-4 font-normal">
          {renderInlineFormatting(subject.tagline || subject.description)}
        </p>

        <div className="pt-3 border-t border-[#E7E3DB] dark:border-[#2B2924] mb-4">
          <span className="font-heading text-[11px] uppercase tracking-[0.08em] font-semibold text-[#5E5B54] dark:text-[#B5B1A8] block mb-2">
            What You Will Cover
          </span>
          <ul className="space-y-1.5 text-xs text-[#252522]/90 dark:text-[#F2EFE9]/90 font-sans">
            {subject.whatYouWillLearn.slice(0, 3).map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-[#C87550] text-[11px] mt-0.5">•</span>
                <span className="line-clamp-1">{renderInlineFormatting(item)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="pt-4 border-t border-[#E7E3DB] dark:border-[#2B2924] flex items-center justify-between text-xs font-heading">
        <span className="font-medium text-[#5E5B54] dark:text-[#B5B1A8]">
          {subject.totalChapters} {subject.totalChapters === 1 ? "Chapter" : "Chapters"} · {subject.estimatedPace.split("•")[0].trim()}
        </span>
        <Link
          href={`/learn/${subject.slug}`}
          className="font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] flex items-center gap-1 transition-colors"
        >
          <span>Study Guide</span>
          <span>&rarr;</span>
        </Link>
      </div>
    </article>
  );
}
