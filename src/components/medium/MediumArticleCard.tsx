"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { MediumArticle } from "@/lib/mediumTypes";

interface MediumArticleCardProps {
  article: MediumArticle;
  variant?: "default" | "lead";
}

function CoverImage({
  src,
  alt,
  sizes,
  onError,
}: {
  src: string;
  alt: string;
  sizes: string;
  onError: () => void;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      unoptimized={src.startsWith("http")}
      loading="lazy"
      onError={onError}
      className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
    />
  );
}

function formatTagLabel(tag: string): string {
  return tag
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function MediumArticleCard({
  article,
  variant = "default",
}: MediumArticleCardProps) {
  const [imgSrc, setImgSrc] = useState<string>(article.coverImage || article.fallbackImage);
  const [didFallback, setDidFallback] = useState<boolean>(false);

  const primaryTag = article.tags[0] ? formatTagLabel(article.tags[0]) : "Medium Story";

  const handleImageError = () => {
    if (!didFallback && imgSrc !== article.fallbackImage) {
      setDidFallback(true);
      setImgSrc(article.fallbackImage);
    }
  };

  if (variant === "lead") {
    return (
      <a
        href={article.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Read "${article.title}" on Medium (opens in a new tab)`}
        className="group rounded-[8px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] hover:border-[#A9CCE5] dark:hover:border-[#33536D] overflow-hidden editorial-card grid grid-cols-1 lg:grid-cols-12 transition-colors"
      >
        <div className="relative lg:col-span-6 w-full aspect-[16/10] lg:aspect-auto lg:min-h-[300px] bg-[#EAF3FA] dark:bg-[#13222F] overflow-hidden border-b lg:border-b-0 lg:border-r border-[#DCE8F1] dark:border-[#24384A]">
          <CoverImage
            src={imgSrc}
            alt={`${article.title} — cover image`}
            sizes="(max-width: 1024px) 100vw, 50vw"
            onError={handleImageError}
          />
        </div>

        <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#687A89] dark:text-[#9BB0C2] mb-4">
              <span className="px-2.5 py-0.5 rounded-[4px] bg-[#E5F1FA] dark:bg-[#172837] border border-[#DCE8F1] dark:border-[#24384A] text-[#527D9D] dark:text-[#7DAAC9] font-semibold truncate max-w-[200px]">
                {primaryTag}
              </span>
              <time dateTime={article.isoDate} className="shrink-0">
                {article.publishedDate}
              </time>
            </div>

            <h3 className="font-heading text-2xl sm:text-[28px] font-extrabold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] dark:group-hover:text-[#7DAAC9] transition-colors leading-[1.2] tracking-[-0.02em] mb-3">
              {article.title}
            </h3>

            {article.subtitle && (
              <p className="text-[15px] text-[#687A89] dark:text-[#9BB0C2] leading-[1.7] line-clamp-3">
                {article.subtitle}
              </p>
            )}
          </div>

          <div className="pt-6 mt-6 border-t border-[#DCE8F1] dark:border-[#24384A] flex items-center justify-between text-xs">
            <span className="font-mono text-[11px] text-[#687A89] dark:text-[#9BB0C2]">
              Medium · {article.author}
            </span>
            <span className="font-heading font-bold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] dark:group-hover:text-[#7DAAC9] inline-flex items-center gap-1 transition-colors">
              <span>Read on Medium</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </a>
    );
  }

  return (
    <a
      href={article.link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Read "${article.title}" on Medium (opens in a new tab)`}
      className="group rounded-[8px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] hover:border-[#A9CCE5] dark:hover:border-[#33536D] overflow-hidden editorial-card flex flex-col justify-between h-full transition-colors"
    >
      <div>
        {/* Cover Image (Consistent 16:9 Ratio with Graceful Fallback) */}
        <div className="relative w-full aspect-[16/9] bg-[#EAF3FA] dark:bg-[#13222F] overflow-hidden border-b border-[#DCE8F1] dark:border-[#24384A]">
          <CoverImage
            src={imgSrc}
            alt={`${article.title} — cover image`}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            onError={handleImageError}
          />
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.08em] text-[#687A89] dark:text-[#9BB0C2] mb-3">
            <span className="px-2.5 py-0.5 rounded-[4px] bg-[#E5F1FA] dark:bg-[#172837] border border-[#DCE8F1] dark:border-[#24384A] text-[#527D9D] dark:text-[#7DAAC9] font-semibold truncate max-w-[180px]">
              {primaryTag}
            </span>
            <time dateTime={article.isoDate} className="shrink-0">
              {article.publishedDate}
            </time>
          </div>

          <h3 className="font-heading text-lg sm:text-[19px] font-bold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] dark:group-hover:text-[#7DAAC9] transition-colors leading-snug mb-2 line-clamp-2">
            {article.title}
          </h3>

          {article.subtitle && (
            <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] leading-[1.65] line-clamp-2">
              {article.subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Action Strip */}
      <div className="px-5 sm:px-6 pb-5 pt-3.5 border-t border-[#DCE8F1] dark:border-[#24384A] flex items-center justify-between text-xs">
        <span className="font-mono text-[11px] text-[#687A89] dark:text-[#9BB0C2]">
          Medium · {article.author}
        </span>
        <span className="font-heading font-bold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] dark:group-hover:text-[#7DAAC9] inline-flex items-center gap-1 transition-colors">
          <span>Read on Medium</span>
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </a>
  );
}
