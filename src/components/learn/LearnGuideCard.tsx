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
    <article className={`group flex flex-col justify-between border border-neutral-200/90 dark:border-neutral-800/80 bg-white dark:bg-[#11141E] p-6 hover:border-neutral-400 dark:hover:border-neutral-600 transition-all duration-300 ${featured ? "lg:col-span-2" : ""}`}>
      <div>
        {/* Meta Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-2xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400 mb-3">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-blue-600 dark:bg-blue-400" />
            <span className="font-bold text-neutral-800 dark:text-neutral-200">
              {guide.categorySlug.replace("-", " ")}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 text-[10px] text-neutral-600 dark:text-neutral-300">
              {guide.level}
            </span>
            <span>{guide.readTime}</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-neutral-950 dark:text-white leading-snug mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          <Link href={guideHref}>
            {guide.title}
          </Link>
        </h3>

        {/* Subtitle / Excerpt */}
        <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal mb-4 line-clamp-2">
          {guide.subtitle || guide.excerpt}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {guide.tags.slice(0, 3).map((tag, i) => (
            <span
              key={i}
              className="text-[10px] font-mono px-2 py-0.5 border border-neutral-200/80 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50 text-neutral-500 dark:text-neutral-400"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Action Bar */}
      <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800/80 flex items-center justify-between">
        <span className="text-[11px] font-mono text-neutral-400">
          Published {guide.publishedDate}
        </span>
        <Link
          href={guideHref}
          className="text-xs font-mono uppercase tracking-wider font-bold text-neutral-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 flex items-center gap-1.5 transition-colors"
        >
          <span>Read Guide</span>
          <span>&rarr;</span>
        </Link>
      </div>
    </article>
  );
}
