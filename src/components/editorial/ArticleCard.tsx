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
      <article className="group rounded-2xl border border-[#DFE3EE] dark:border-[#252A3B] border-t-2 border-t-[#2B4EFF] bg-[#FFFFFF] dark:bg-[#151822] p-6 sm:p-8 editorial-card">
        <div className="flex flex-wrap items-center gap-3 font-heading text-xs uppercase tracking-[0.08em] font-semibold text-[#5E6270] dark:text-[#9BA1B4] mb-3">
          <span className="text-[#2B4EFF] dark:text-[#5D7BFF] font-bold">{subcategoryLabel}</span>
          <span>·</span>
          <span>{article.publishedDate}</span>
          <span>·</span>
          <span>{article.readTime}</span>
        </div>

        <h2 className="font-heading text-[26px] sm:text-[32px] font-bold text-[#161822] dark:text-[#F5F6FA] tracking-tight leading-snug mb-3 group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] transition-colors">
          <Link href={`/articles/${article.slug}`}>{article.title}</Link>
        </h2>

        <p className="text-base text-[#5E6270] dark:text-[#9BA1B4] leading-[1.7] mb-5 max-w-3xl">
          {article.subtitle || article.excerpt}
        </p>

        <Link
          href={`/articles/${article.slug}`}
          className="font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#161822] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] inline-flex items-center gap-1.5 transition-colors"
        >
          <span>Read article</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </article>
    );
  }

  if (cardVariant === "minimal" || cardVariant === "horizontal") {
    return (
      <article className="group py-4 border-b border-[#DFE3EE] dark:border-[#252A3B] last:border-b-0 flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 font-heading text-xs uppercase tracking-[0.08em] font-semibold text-[#5E6270] dark:text-[#9BA1B4] mb-1">
            {index !== undefined && (
              <span className="text-[#2B4EFF] dark:text-[#5D7BFF] font-bold">
                {String(index + 1).padStart(2, "0")}
              </span>
            )}
            <span>{subcategoryLabel}</span>
            <span>·</span>
            <span>{article.readTime}</span>
          </div>
          <h3 className="font-heading text-lg font-bold text-[#161822] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] transition-colors">
            <Link href={`/articles/${article.slug}`}>{article.title}</Link>
          </h3>
        </div>
        <Link
          href={`/articles/${article.slug}`}
          aria-label={`Read ${article.title}`}
          className="w-8 h-8 rounded-full border border-[#DFE3EE] dark:border-[#252A3B] flex items-center justify-center text-[#161822] dark:text-[#F5F6FA] group-hover:bg-[#2B4EFF] group-hover:border-[#2B4EFF] group-hover:text-white shrink-0 transition-colors"
        >
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </article>
    );
  }

  return (
    <article className="group rounded-2xl border border-[#DFE3EE] dark:border-[#252A3B] bg-[#FFFFFF] dark:bg-[#151822] p-6 editorial-card flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between gap-2 font-heading text-xs uppercase tracking-[0.08em] font-bold text-[#5E6270] dark:text-[#9BA1B4] mb-3">
          <span className="px-2.5 py-0.5 rounded-full bg-[#ECEFF5] dark:bg-[#1D2130] text-[#2B4EFF] dark:text-[#5D7BFF]">
            {subcategoryLabel}
          </span>
          <span>{article.readTime}</span>
        </div>

        <h3 className="font-heading text-[20px] font-bold text-[#161822] dark:text-[#F5F6FA] leading-snug mb-2.5 group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] transition-colors">
          <Link href={`/articles/${article.slug}`}>{article.title}</Link>
        </h3>

        <p className="text-[15px] text-[#5E6270] dark:text-[#9BA1B4] leading-[1.68] line-clamp-3 mb-5">
          {article.subtitle || article.excerpt}
        </p>
      </div>

      <div className="pt-3.5 border-t border-[#DFE3EE] dark:border-[#252A3B] flex items-center justify-between text-xs">
        <span className="font-medium text-[#7C8191]">{article.publishedDate}</span>
        <Link
          href={`/articles/${article.slug}`}
          className="font-heading font-bold text-[#161822] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] inline-flex items-center gap-1 transition-colors"
        >
          <span>Read article</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
}
