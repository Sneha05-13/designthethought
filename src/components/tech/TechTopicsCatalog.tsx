"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { X } from "lucide-react";
import {
  EditorialArticle,
  TECH_ARTICLE_SUBCATEGORIES,
  TechArticleSubcategoryId,
} from "@/data/editorialArticles";

interface TechTopicsCatalogProps {
  articles: EditorialArticle[];
}

type CategoryFilterId = "all" | TechArticleSubcategoryId;

const CATEGORY_IMAGE_POOLS: Record<TechArticleSubcategoryId, string[]> = {
  "ai-tech": [
    "/images/editorial/ai-frontier.jpg",
    "/images/editorial/emerging-tech.jpg",
    "/images/editorial/cloud-systems.jpg",
  ],
  "startups-biz": [
    "/images/editorial/tech-workspace.jpg",
    "/images/editorial/hero-editorial.jpg",
  ],
  "design-growth": [
    "/images/editorial/web-engineering.jpg",
    "/images/editorial/ai-editorial.jpg",
  ],
};

function getArticleThumbnail(article: EditorialArticle, index: number): string {
  const pool = CATEGORY_IMAGE_POOLS[article.categorySlug] || CATEGORY_IMAGE_POOLS["ai-tech"];
  return pool[index % pool.length];
}

export default function TechTopicsCatalog({ articles }: TechTopicsCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilterId>("all");
  const [articleQuery, setArticleQuery] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const param = (params.get("category") || params.get("topic")) as CategoryFilterId | null;
    if (
      param &&
      (param === "all" || TECH_ARTICLE_SUBCATEGORIES.some((c) => c.id === param))
    ) {
      setActiveCategory(param);
    }
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryFilterId, number> = {
      all: articles.length,
      "ai-tech": 0,
      "startups-biz": 0,
      "design-growth": 0,
    };
    articles.forEach((art) => {
      counts[art.categorySlug] = (counts[art.categorySlug] || 0) + 1;
    });
    return counts;
  }, [articles]);

  const filteredArticles = useMemo(() => {
    const q = articleQuery.trim().toLowerCase();
    return articles.filter((art) => {
      const matchesCat = activeCategory === "all" || art.categorySlug === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        art.title.toLowerCase().includes(q) ||
        art.subtitle.toLowerCase().includes(q) ||
        art.excerpt.toLowerCase().includes(q) ||
        art.category.toLowerCase().includes(q)
      );
    });
  }, [articles, activeCategory, articleQuery]);

  const featuredArticles = useMemo(
    () => articles.filter((a) => a.featured).slice(0, 3),
    [articles]
  );

  const leadFeatured = featuredArticles[0];
  const sideFeatured = featuredArticles.slice(1, 3);

  const activeCategoryMeta = TECH_ARTICLE_SUBCATEGORIES.find(
    (c) => c.id === activeCategory
  );

  return (
    <div className="space-y-16">
      {/* 1. Three Editorial Category Desks inside Tech Articles */}
      <div>
        <div className="pb-4 mb-6 border-b border-[#E7E3DB] dark:border-[#2B2924] flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="font-heading text-xs uppercase tracking-[0.08em] text-[#C87550] font-semibold block mb-1">
              Editorial Coverage Inside Tech Articles
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#252522] dark:text-[#F2EFE9]">
              Three Editorial Pillars
            </h2>
          </div>
          <span className="text-xs font-heading font-medium text-[#5E5B54] dark:text-[#B5B1A8]">
            Click a pillar below to filter the archive
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {TECH_ARTICLE_SUBCATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(isSelected ? "all" : cat.id)}
                className={`text-left p-6 bg-[#FFFFFF] dark:bg-[#1B1A17] border editorial-card flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? "border-[#C87550] ring-1 ring-[#C87550]/40 bg-[#F8F7F3] dark:bg-[#201E1A]"
                    : "border-[#E7E3DB] dark:border-[#2B2924] hover:border-[#C87550]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="font-heading text-[11px] uppercase tracking-[0.08em] text-[#C87550] font-semibold">
                      {cat.eyebrow}
                    </span>
                    <span className="text-xs font-heading font-semibold px-2.5 py-0.5 rounded-[3px] bg-[#EEEAE2] dark:bg-[#24221E] text-[#252522] dark:text-[#F2EFE9]">
                      {categoryCounts[cat.id]} Articles
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-bold text-[#252522] dark:text-[#F2EFE9] mb-2">
                    {cat.label}
                  </h3>

                  <p className="text-sm text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.65] mb-4">
                    {cat.description}
                  </p>
                </div>

                <div className="pt-3.5 border-t border-[#E7E3DB] dark:border-[#2B2924] flex flex-wrap gap-1.5">
                  {cat.topics.map((topic) => (
                    <span
                      key={topic}
                      className="text-[11px] font-medium px-2 py-0.5 rounded-[3px] bg-[#F8F7F3] dark:bg-[#141412] border border-[#E7E3DB] dark:border-[#2B2924] text-[#5E5B54] dark:text-[#B5B1A8]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Featured Articles Editorial Spread */}
      {activeCategory === "all" && articleQuery.trim() === "" && leadFeatured && (
        <div className="pt-6 border-t border-[#E7E3DB] dark:border-[#2B2924]">
          <div className="pb-4 mb-6 border-b border-[#E7E3DB] dark:border-[#2B2924]">
            <span className="font-heading text-xs uppercase tracking-[0.08em] text-[#C87550] font-semibold block mb-1">
              Highlights
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#252522] dark:text-[#F2EFE9]">
              Featured Tech Articles
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Lead Featured Story */}
            <article className="lg:col-span-7 group bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] hover:border-[#C87550] editorial-card overflow-hidden flex flex-col justify-between">
              <div>
                <Link
                  href={`/articles/${leadFeatured.slug}`}
                  className="block relative aspect-[16/9] w-full overflow-hidden border-b border-[#E7E3DB] dark:border-[#2B2924] bg-[#EEEAE2] dark:bg-[#24221E]"
                >
                  <Image
                    src={getArticleThumbnail(leadFeatured, 0)}
                    alt={leadFeatured.coverAlt || leadFeatured.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 56vw"
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </Link>
                <div className="p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-2 font-heading text-[11px] uppercase tracking-[0.08em] font-medium text-[#5E5B54] dark:text-[#B5B1A8] mb-3">
                    <span className="px-2.5 py-0.5 rounded-[3px] bg-[#EEEAE2] dark:bg-[#24221E] text-[#C87550] font-semibold">
                      {leadFeatured.category}
                    </span>
                    <span>{leadFeatured.publishedDate} · {leadFeatured.readTime}</span>
                  </div>
                  <h3 className="font-heading text-2xl sm:text-[26px] font-bold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors mb-2.5 leading-snug">
                    <Link href={`/articles/${leadFeatured.slug}`}>{leadFeatured.title}</Link>
                  </h3>
                  <p className="text-sm sm:text-base text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.68]">
                    {leadFeatured.subtitle || leadFeatured.excerpt}
                  </p>
                </div>
              </div>
              <div className="px-6 sm:px-7 py-4 border-t border-[#E7E3DB] dark:border-[#2B2924] flex items-center justify-between text-xs">
                <span className="font-medium text-[#5E5B54] dark:text-[#B5B1A8]">
                  By {leadFeatured.author.name}
                </span>
                <Link
                  href={`/articles/${leadFeatured.slug}`}
                  className="font-heading font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors"
                >
                  Read feature &rarr;
                </Link>
              </div>
            </article>

            {/* Secondary Featured Stories */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {sideFeatured.map((article, idx) => (
                <article
                  key={article.slug}
                  className="flex-1 group bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] border-l-2 border-l-[#C87550] p-6 hover:border-[#C87550] editorial-card flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-heading text-[11px] uppercase tracking-[0.08em] font-medium text-[#5E5B54] dark:text-[#B5B1A8] mb-2.5">
                      <span className="text-[#C87550] font-semibold">
                        0{idx + 2} · {article.category}
                      </span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="font-heading text-xl font-bold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors mb-2 leading-snug">
                      <Link href={`/articles/${article.slug}`}>{article.title}</Link>
                    </h3>
                    <p className="text-sm text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.65] line-clamp-3">
                      {article.subtitle || article.excerpt}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#E7E3DB] dark:border-[#2B2924] flex items-center justify-between text-xs">
                    <span className="font-medium text-[#5E5B54] dark:text-[#B5B1A8]">
                      {article.publishedDate}
                    </span>
                    <Link
                      href={`/articles/${article.slug}`}
                      className="font-heading font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors"
                    >
                      Read article &rarr;
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 3. Complete Filterable Articles Collection (All 40) */}
      <div id="articles" className="pt-6 border-t border-[#E7E3DB] dark:border-[#2B2924] scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 mb-6 border-b border-[#E7E3DB] dark:border-[#2B2924]">
          <div>
            <span className="font-heading text-xs uppercase tracking-[0.08em] text-[#C87550] font-semibold block mb-1">
              Complete Collection · {articles.length} Articles
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#252522] dark:text-[#F2EFE9]">
              {activeCategoryMeta
                ? `${activeCategoryMeta.label} Articles (${filteredArticles.length})`
                : `All Published Articles (${filteredArticles.length})`}
            </h2>
            {activeCategoryMeta && (
              <p className="text-sm text-[#5E5B54] dark:text-[#B5B1A8] mt-1.5 max-w-2xl">
                {activeCategoryMeta.description}
              </p>
            )}
          </div>

          <div className="relative w-full md:w-80">
            <input
              type="search"
              value={articleQuery}
              onChange={(e) => setArticleQuery(e.target.value)}
              placeholder="Search articles by keyword..."
              aria-label="Search articles by keyword"
              className="w-full pl-3.5 pr-9 py-2.5 rounded-[4px] border border-[#E7E3DB] dark:border-[#2B2924] bg-[#FFFFFF] dark:bg-[#1B1A17] text-sm text-[#252522] dark:text-[#F2EFE9] placeholder-[#77746D] dark:placeholder-[#A6A299] focus:outline-hidden focus:border-[#C87550]"
            />
            {articleQuery && (
              <button
                type="button"
                onClick={() => setArticleQuery("")}
                aria-label="Clear article search"
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#77746D] hover:text-[#252522] dark:hover:text-[#F2EFE9] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 pb-8">
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            className={`px-3.5 py-2 rounded-[4px] font-heading text-xs font-semibold transition-colors cursor-pointer ${
              activeCategory === "all"
                ? "bg-[#252522] dark:bg-[#F2EFE9] text-[#F8F7F3] dark:text-[#141412]"
                : "bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] text-[#5E5B54] dark:text-[#B5B1A8] hover:border-[#C87550] hover:text-[#252522] dark:hover:text-[#F2EFE9]"
            }`}
          >
            All Articles ({categoryCounts.all})
          </button>

          {TECH_ARTICLE_SUBCATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-2 rounded-[4px] font-heading text-xs font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#252522] dark:bg-[#F2EFE9] text-[#F8F7F3] dark:text-[#141412]"
                    : "bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] text-[#5E5B54] dark:text-[#B5B1A8] hover:border-[#C87550] hover:text-[#252522] dark:hover:text-[#F2EFE9]"
                }`}
              >
                {cat.label} ({categoryCounts[cat.id]})
              </button>
            );
          })}

          {(activeCategory !== "all" || articleQuery.trim() !== "") && (
            <button
              type="button"
              onClick={() => {
                setActiveCategory("all");
                setArticleQuery("");
              }}
              className="ml-auto font-heading text-xs font-semibold text-[#C87550] hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>

        {filteredArticles.length === 0 ? (
          <div className="p-12 text-center bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924]">
            <span className="font-heading text-xs uppercase tracking-[0.08em] text-[#C87550] font-semibold block mb-2">
              No Matches
            </span>
            <p className="font-heading text-lg font-bold text-[#252522] dark:text-[#F2EFE9] mb-1">
              No matching articles found
            </p>
            <p className="text-sm text-[#5E5B54] dark:text-[#B5B1A8] mb-5">
              Clear your search filter or reset category selection to view all {articles.length} articles.
            </p>
            <button
              type="button"
              onClick={() => {
                setArticleQuery("");
                setActiveCategory("all");
              }}
              className="px-4 py-2 rounded-[4px] bg-[#252522] dark:bg-[#F2EFE9] text-[#F8F7F3] dark:text-[#141412] font-heading text-xs font-semibold hover:bg-[#C87550] dark:hover:bg-[#C87550] dark:hover:text-white transition-colors cursor-pointer"
            >
              Show All Articles
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article, idx) => (
              <article
                key={article.slug}
                className="group bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] hover:border-[#C87550] editorial-card overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <Link
                    href={`/articles/${article.slug}`}
                    className="block relative aspect-[16/9] w-full overflow-hidden border-b border-[#E7E3DB] dark:border-[#2B2924] bg-[#EEEAE2] dark:bg-[#24221E]"
                  >
                    <Image
                      src={getArticleThumbnail(article, idx)}
                      alt={article.coverAlt || article.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </Link>
                  <div className="p-6 pb-4">
                    <div className="flex items-center justify-between gap-2 font-heading text-[11px] uppercase tracking-[0.08em] font-medium text-[#5E5B54] dark:text-[#B5B1A8] mb-2.5">
                      <span className="px-2 py-0.5 rounded-[3px] bg-[#EEEAE2] dark:bg-[#24221E] text-[#C87550] font-semibold">
                        {article.category}
                      </span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="font-heading text-lg sm:text-[19px] font-bold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors mb-2 leading-snug">
                      <Link href={`/articles/${article.slug}`}>{article.title}</Link>
                    </h3>
                    <p className="text-sm text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.65] line-clamp-3">
                      {article.subtitle || article.excerpt}
                    </p>
                  </div>
                </div>
                <div className="px-6 py-4 border-t border-[#E7E3DB] dark:border-[#2B2924] flex items-center justify-between text-xs">
                  <span className="font-medium text-[#5E5B54] dark:text-[#B5B1A8]">
                    {article.publishedDate}
                  </span>
                  <Link
                    href={`/articles/${article.slug}`}
                    className="font-heading font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors"
                  >
                    Read article &rarr;
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
