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
      className={`group flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 editorial-card ${
        featured ? "lg:col-span-2" : ""
      }`}
    >
      <div>
        {/* Meta Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-2xs font-heading uppercase tracking-widest text-slate-600 dark:text-slate-400 mb-3">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#527D9D]" />
            <span className="font-bold text-slate-900 dark:text-slate-100">
              {guide.categorySlug.replace("-", " ")}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full border border-slate-200 dark:border-slate-800 bg-blue-50 dark:bg-blue-950/60 text-[10px] text-slate-600 dark:text-slate-400">
              {guide.level}
            </span>
            <span>{guide.readTime}</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 leading-snug mb-2 group-hover:text-[#2563EB] dark:group-hover:text-blue-400 transition-colors">
          <Link href={guideHref}>{guide.title}</Link>
        </h3>

        {/* Subtitle / Excerpt */}
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-normal mb-4 line-clamp-2">
          {guide.subtitle || guide.excerpt}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {guide.tags.slice(0, 3).map((tag, i) => (
            <span
              key={i}
              className="text-[10px] font-heading px-2.5 py-0.5 rounded-full border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950 text-slate-600 dark:text-slate-400"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Action Bar */}
      <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <span className="text-[11px] font-heading text-slate-600">
          Published {guide.publishedDate}
        </span>
        <Link
          href={guideHref}
          className="text-xs font-heading uppercase tracking-wider font-bold text-slate-900 dark:text-slate-100 group-hover:text-[#2563EB] dark:group-hover:text-blue-400 flex items-center gap-1.5 transition-colors"
        >
          <span>Read Guide</span>
          <span>&rarr;</span>
        </Link>
      </div>
    </article>
  );
}
