import React from "react";
import Link from "next/link";
import { LearnGuide } from "@/data/learnData";

interface LearnGuideCardProps {
  guide: LearnGuide;
  featured?: boolean;
}

export default function LearnGuideCard({ guide, featured = false }: LearnGuideCardProps) {
  const guideHref = guide.relatedArticleSlug
    ? `/articles/${guide.relatedArticleSlug}`
    : `/learn/${guide.categorySlug}/${guide.slug}`;

  return (
    <article
      className={`group flex flex-col justify-between rounded-2xl border border-[#DFE3EE] dark:border-[#252A3B] bg-[#FFFFFF] dark:bg-[#151822] p-6 editorial-card ${
        featured ? "lg:col-span-2" : ""
      }`}
    >
      <div>
        {/* Meta Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-2xs font-heading uppercase tracking-widest text-[#5E6270] dark:text-[#9BA1B4] mb-3">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2B4EFF]" />
            <span className="font-bold text-[#161822] dark:text-[#F5F6FA]">
              {guide.categorySlug.replace("-", " ")}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full border border-[#DFE3EE] dark:border-[#252A3B] bg-[#ECEFF5] dark:bg-[#1D2130] text-[10px] text-[#5E6270] dark:text-[#9BA1B4]">
              {guide.level}
            </span>
            <span>{guide.readTime}</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-[#161822] dark:text-[#F5F6FA] leading-snug mb-2 group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] transition-colors">
          <Link href={guideHref}>{guide.title}</Link>
        </h3>

        {/* Subtitle / Excerpt */}
        <p className="text-xs sm:text-sm text-[#5E6270] dark:text-[#9BA1B4] leading-relaxed font-normal mb-4 line-clamp-2">
          {guide.subtitle || guide.excerpt}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {guide.tags.slice(0, 3).map((tag, i) => (
            <span
              key={i}
              className="text-[10px] font-heading px-2.5 py-0.5 rounded-full border border-[#DFE3EE] dark:border-[#252A3B] bg-[#F7F8FA] dark:bg-[#0E1016] text-[#5E6270] dark:text-[#9BA1B4]"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Action Bar */}
      <div className="pt-4 border-t border-[#DFE3EE] dark:border-[#252A3B] flex items-center justify-between">
        <span className="text-[11px] font-heading text-[#7C8191]">
          Published {guide.publishedDate}
        </span>
        <Link
          href={guideHref}
          className="text-xs font-heading uppercase tracking-wider font-bold text-[#161822] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] flex items-center gap-1.5 transition-colors"
        >
          <span>Read Guide</span>
          <span>&rarr;</span>
        </Link>
      </div>
    </article>
  );
}
