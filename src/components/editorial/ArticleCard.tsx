import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EditorialArticle, getTechSubcategory } from "@/data/editorialArticles";

interface ArticleCardProps {
  article: EditorialArticle;
  featured?: boolean;
  variant?: "standard" | "featured" | "horizontal" | "minimal";
  index?: number;
}

export default function ArticleCard({
  article,
  featured = false,
  variant,
  index,
}: ArticleCardProps) {
  const cardVariant = variant || (featured ? "featured" : "standard");
  const subcategoryLabel = getTechSubcategory(article).label;

  if (cardVariant === "featured") {
    return (
      <article className="group rounded-2xl border border-slate-200 dark:border-slate-800 border-t-2 border-t-[#2563EB] bg-white dark:bg-slate-900 p-6 sm:p-8 dtt-card">
        <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium text-slate-500 dark:text-slate-400 mb-3">
          <span className="px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-[#2563EB] dark:text-blue-300 font-semibold">
            {subcategoryLabel}
          </span>
          <span>·</span>
          <span>{article.publishedDate}</span>
          <span>·</span>
          <span>{article.readTime}</span>
        </div>

        <h2 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight leading-snug mb-3 group-hover:text-[#2563EB] dark:group-hover:text-blue-400 transition-colors">
          <Link href={`/articles/${article.slug}`}>{article.title}</Link>
        </h2>

        <p className="text-base text-slate-600 dark:text-slate-400 leading-[1.7] mb-5 max-w-3xl">
          {article.subtitle || article.excerpt}
        </p>

        <Link
          href={`/articles/${article.slug}`}
          className="font-heading text-xs font-semibold text-[#2563EB] dark:text-blue-400 inline-flex items-center gap-1.5 transition-colors"
        >
          <span>Read article</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </article>
    );
  }

  if (cardVariant === "minimal" || cardVariant === "horizontal") {
    return (
      <article className="group py-4 border-b border-slate-200/80 dark:border-slate-800 last:border-b-0 flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
            {index !== undefined && (
              <span className="font-mono text-[#2563EB] dark:text-blue-400 font-bold">
                {String(index + 1).padStart(2, "0")}
              </span>
            )}
            <span className="font-semibold text-[#2563EB] dark:text-blue-400">
              {subcategoryLabel}
            </span>
            <span>·</span>
            <span>{article.readTime}</span>
          </div>
          <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-blue-400 transition-colors">
            <Link href={`/articles/${article.slug}`}>{article.title}</Link>
          </h3>
        </div>
        <Link
          href={`/articles/${article.slug}`}
          aria-label={`Read ${article.title}`}
          className="w-8 h-8 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-300 group-hover:bg-[#2563EB] group-hover:border-[#2563EB] group-hover:text-white shrink-0 transition-colors"
        >
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </article>
    );
  }

  return (
    <article className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 dtt-card flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 mb-3.5">
          <span className="px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200/70 dark:border-blue-800/70 text-[#2563EB] dark:text-blue-300 font-semibold">
            {subcategoryLabel}
          </span>
          <span className="font-mono text-[11px]">{article.readTime}</span>
        </div>

        <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white leading-snug mb-2.5 group-hover:text-[#2563EB] dark:group-hover:text-blue-400 transition-colors">
          <Link href={`/articles/${article.slug}`}>{article.title}</Link>
        </h3>

        <p className="text-[15px] text-slate-600 dark:text-slate-400 leading-[1.68] line-clamp-3 mb-5">
          {article.subtitle || article.excerpt}
        </p>
      </div>

      <div className="pt-3.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
        <span className="font-medium text-slate-500 dark:text-slate-400">{article.publishedDate}</span>
        <Link
          href={`/articles/${article.slug}`}
          className="font-heading font-semibold text-[#2563EB] dark:text-blue-400 inline-flex items-center gap-1 transition-colors"
        >
          <span>Read article</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
}
