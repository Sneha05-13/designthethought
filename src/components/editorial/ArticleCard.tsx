import React from "react";
import Link from "next/link";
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
      <article className="group border border-[#E7E3DB] dark:border-[#2B2924] bg-[#FFFFFF] dark:bg-[#1B1A17] p-6 sm:p-8 hover:border-[#C87550] editorial-card">
        <div className="flex flex-wrap items-center gap-3 font-heading text-xs uppercase tracking-[0.08em] font-medium text-[#5E5B54] dark:text-[#B5B1A8] mb-3">
          <span className="px-2 py-0.5 rounded-[3px] bg-[#EEEAE2] dark:bg-[#24221E] text-[#C87550] font-semibold">
            {subcategoryLabel}
          </span>
          <span>{article.publishedDate}</span>
          <span>·</span>
          <span>{article.readTime}</span>
        </div>

        <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#252522] dark:text-[#F2EFE9] tracking-tight leading-snug mb-3 group-hover:text-[#C87550] transition-colors">
          <Link href={`/articles/${article.slug}`}>{article.title}</Link>
        </h2>

        <p className="text-base text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.7] mb-5 max-w-3xl">
          {article.subtitle || article.excerpt}
        </p>

        <Link
          href={`/articles/${article.slug}`}
          className="font-heading text-sm font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] inline-flex items-center gap-1 transition-colors"
        >
          <span>Read article</span>
          <span>&rarr;</span>
        </Link>
      </article>
    );
  }

  if (cardVariant === "minimal" || cardVariant === "horizontal") {
    return (
      <article className="group py-4 border-b border-[#E7E3DB] dark:border-[#2B2924] last:border-b-0 flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 font-heading text-[11px] uppercase tracking-[0.08em] font-medium text-[#5E5B54] dark:text-[#B5B1A8] mb-1">
            {index !== undefined && <span className="text-[#C87550] font-semibold">0{index + 1}</span>}
            <span>{subcategoryLabel}</span>
            <span>·</span>
            <span>{article.readTime}</span>
          </div>
          <h3 className="font-heading text-base font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors">
            <Link href={`/articles/${article.slug}`}>{article.title}</Link>
          </h3>
        </div>
        <Link
          href={`/articles/${article.slug}`}
          className="font-heading text-xs font-semibold text-[#C87550] shrink-0 mt-1"
        >
          &rarr;
        </Link>
      </article>
    );
  }

  return (
    <article className="group border border-[#E7E3DB] dark:border-[#2B2924] bg-[#FFFFFF] dark:bg-[#1B1A17] p-6 hover:border-[#C87550] editorial-card flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between gap-2 font-heading text-[11px] uppercase tracking-[0.08em] font-medium text-[#5E5B54] dark:text-[#B5B1A8] mb-3">
          <span className="px-2 py-0.5 rounded-[3px] bg-[#EEEAE2] dark:bg-[#24221E] text-[#C87550] font-semibold">
            {subcategoryLabel}
          </span>
          <span>{article.readTime}</span>
        </div>

        <h3 className="font-heading text-xl font-bold text-[#252522] dark:text-[#F2EFE9] leading-snug mb-2.5 group-hover:text-[#C87550] transition-colors">
          <Link href={`/articles/${article.slug}`}>{article.title}</Link>
        </h3>

        <p className="text-sm text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.65] line-clamp-3 mb-5">
          {article.subtitle || article.excerpt}
        </p>
      </div>

      <div className="pt-3 border-t border-[#E7E3DB] dark:border-[#2B2924] flex items-center justify-between text-xs">
        <span className="font-medium text-[#5E5B54] dark:text-[#B5B1A8]">{article.publishedDate}</span>
        <Link
          href={`/articles/${article.slug}`}
          className="font-heading font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors"
        >
          Read article &rarr;
        </Link>
      </div>
    </article>
  );
}
