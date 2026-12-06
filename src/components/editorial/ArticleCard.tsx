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
      <article className="group border border-[#E7E3DB] dark:border-[#2C2B26] border-t-2 border-t-[#C87550] bg-[#FFFFFF] dark:bg-[#1B1B18] p-6 sm:p-8 hover:border-[#C87550] transition-colors">
        <div className="flex flex-wrap items-center gap-3 font-heading text-xs uppercase tracking-[0.08em] font-semibold text-[#77746D] dark:text-[#A6A39B] mb-3">
          <span className="text-[#C87550] font-bold">{subcategoryLabel}</span>
          <span>·</span>
          <span>{article.publishedDate}</span>
          <span>·</span>
          <span>{article.readTime}</span>
        </div>

        <h2 className="font-heading text-[26px] sm:text-[32px] font-bold text-[#252522] dark:text-[#F8F7F3] tracking-tight leading-snug mb-3 group-hover:text-[#C87550] group-hover:underline underline-offset-4 transition-colors">
          <Link href={`/articles/${article.slug}`}>{article.title}</Link>
        </h2>

        <p className="text-base text-[#77746D] dark:text-[#A6A39B] leading-[1.7] mb-5 max-w-3xl">
          {article.subtitle || article.excerpt}
        </p>

        <Link
          href={`/articles/${article.slug}`}
          className="font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#252522] dark:text-[#F8F7F3] group-hover:text-[#C87550] inline-flex items-center gap-1 transition-colors"
        >
          <span>Read article</span>
          <span>&rarr;</span>
        </Link>
      </article>
    );
  }

  if (cardVariant === "minimal" || cardVariant === "horizontal") {
    return (
      <article className="group py-4 border-b border-[#E7E3DB] dark:border-[#2C2B26] last:border-b-0 flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 font-heading text-xs uppercase tracking-[0.08em] font-semibold text-[#85866A] mb-1">
            {index !== undefined && <span className="text-[#C87550] font-bold">0{index + 1}</span>}
            <span>{subcategoryLabel}</span>
            <span>·</span>
            <span>{article.readTime}</span>
          </div>
          <h3 className="font-heading text-lg font-bold text-[#252522] dark:text-[#F8F7F3] group-hover:text-[#C87550] group-hover:underline underline-offset-4 transition-colors">
            <Link href={`/articles/${article.slug}`}>{article.title}</Link>
          </h3>
        </div>
        <Link
          href={`/articles/${article.slug}`}
          className="font-heading text-xs font-bold text-[#C87550] shrink-0 mt-1"
        >
          &rarr;
        </Link>
      </article>
    );
  }

  return (
    <article className="group border border-[#E7E3DB] dark:border-[#2C2B26] bg-[#FFFFFF] dark:bg-[#1B1B18] p-6 hover:border-[#C87550] transition-colors flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between gap-2 font-heading text-xs uppercase tracking-[0.08em] font-bold text-[#77746D] dark:text-[#A6A39B] mb-3">
          <span className="text-[#C87550]">{subcategoryLabel}</span>
          <span>{article.readTime}</span>
        </div>

        <h3 className="font-heading text-[20px] font-bold text-[#252522] dark:text-[#F8F7F3] leading-snug mb-2.5 group-hover:text-[#C87550] group-hover:underline underline-offset-4 transition-colors">
          <Link href={`/articles/${article.slug}`}>{article.title}</Link>
        </h3>

        <p className="text-[15px] text-[#77746D] dark:text-[#A6A39B] leading-[1.68] line-clamp-3 mb-5">
          {article.subtitle || article.excerpt}
        </p>
      </div>

      <div className="pt-3 border-t border-[#E7E3DB] dark:border-[#2C2B26] flex items-center justify-between text-xs">
        <span className="font-medium text-[#77746D] dark:text-[#A6A39B]">{article.publishedDate}</span>
        <Link
          href={`/articles/${article.slug}`}
          className="font-heading font-bold text-[#252522] dark:text-[#F8F7F3] group-hover:text-[#C87550] transition-colors"
        >
          Read article &rarr;
        </Link>
      </div>
    </article>
  );
}
