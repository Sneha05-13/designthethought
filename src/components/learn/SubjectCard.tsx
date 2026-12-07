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
      className={`group flex flex-col justify-between rounded-2xl border border-[#DFE3EE] dark:border-[#252A3B] bg-[#FFFFFF] dark:bg-[#151822] p-6 sm:p-7 editorial-card ${
        isPrimary ? "border-t-2 border-t-[#2B4EFF]" : ""
      }`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 font-heading text-[11px] uppercase tracking-[0.08em] font-medium text-[#5E6270] dark:text-[#9BA1B4] mb-3">
          <span className="flex items-center gap-1.5 font-semibold text-[#2B4EFF] dark:text-[#5D7BFF]">
            {subject.domain}
          </span>
          {subject.badge && (
            <span className="px-2.5 py-0.5 rounded-full border border-[#DFE3EE] dark:border-[#252A3B] bg-[#ECEFF5] dark:bg-[#1D2130] text-[10px] font-semibold text-[#5E6270] dark:text-[#9BA1B4]">
              {subject.badge}
            </span>
          )}
        </div>

        <h3 className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-[#161822] dark:text-[#F5F6FA] mb-2 group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] transition-colors leading-snug">
          <Link href={`/learn/${subject.slug}`}>{subject.title}</Link>
        </h3>

        <p className="text-sm text-[#5E6270] dark:text-[#9BA1B4] leading-[1.65] mb-4 font-normal">
          {renderInlineFormatting(subject.tagline || subject.description)}
        </p>

        <div className="pt-3 border-t border-[#DFE3EE] dark:border-[#252A3B] mb-4">
          <span className="font-heading text-[11px] uppercase tracking-[0.08em] font-semibold text-[#5E6270] dark:text-[#9BA1B4] block mb-2">
            What You Will Cover
          </span>
          <ul className="space-y-1.5 text-xs text-[#161822]/90 dark:text-[#F5F6FA]/90">
            {subject.whatYouWillLearn.slice(0, 3).map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-[#2B4EFF] dark:text-[#5D7BFF] text-[11px] mt-0.5">•</span>
                <span className="line-clamp-1">{renderInlineFormatting(item)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="pt-4 border-t border-[#DFE3EE] dark:border-[#252A3B] flex items-center justify-between text-xs font-heading">
        <span className="font-medium text-[#5E6270] dark:text-[#9BA1B4]">
          {subject.totalChapters} {subject.totalChapters === 1 ? "Chapter" : "Chapters"} ·{" "}
          {subject.estimatedPace.split("•")[0].trim()}
        </span>
        <Link
          href={`/learn/${subject.slug}`}
          className="font-semibold text-[#161822] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] flex items-center gap-1 transition-colors"
        >
          <span>Study Guide</span>
          <span>&rarr;</span>
        </Link>
      </div>
    </article>
  );
}
