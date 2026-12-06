"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, X } from "lucide-react";
import {
  EditorialArticle,
  TECH_ARTICLE_SUBCATEGORIES,
  TechArticleSubcategoryId,
} from "@/data/editorialArticles";

interface TechTopicsCatalogProps {
  articles: EditorialArticle[];
}

type CategoryFilterId = "all" | TechArticleSubcategoryId;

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
      {/* 1. Three Editorial Pillars (Text-Only Category Blocks) */}
      <div>
        <div className="pb-4 mb-6 border-b border-[#E7E3DB] dark:border-[#2C2B26] flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="font-heading text-xs uppercase tracking-[0.12em] text-[#85866A] font-bold block mb-1">
              Publication Desks
            </span>
            <h2 className="font-heading text-[28px] sm:text-[32px] font-extrabold text-[#252522] dark:text-[#F8F7F3]">
              Three Editorial Pillars
            </h2>
          </div>
          <span className="text-xs font-heading font-semibold text-[#77746D] dark:text-[#A6A39B]">
            Select any pillar to filter the collection
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {TECH_ARTICLE_SUBCATEGORIES.map((cat, idx) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(isSelected ? "all" : cat.id)}
                className={`text-left p-7 bg-[#FFFFFF] dark:bg-[#1B1B18] border border-t-2 editorial-card flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? "border-[#C87550] border-t-[#C87550] ring-1 ring-[#C87550]/35"
                    : "border-[#E7E3DB] dark:border-[#2C2B26] border-t-[#252522] dark:border-t-[#85866A] hover:border-[#C87550]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-heading text-xs uppercase tracking-[0.12em] text-[#C87550] font-bold">
                      0{idx + 1} · {cat.eyebrow}
                    </span>
                    <span className="text-xs font-heading font-bold text-[#85866A]">
                      {categoryCounts[cat.id]} Articles
                    </span>
                  </div>

                  <h3 className="font-heading text-[21px] sm:text-[23px] font-bold text-[#252522] dark:text-[#F8F7F3] mb-2">
                    {cat.label}
                  </h3>

                  <p className="text-[15px] text-[#77746D] dark:text-[#A6A39B] leading-[1.68] mb-5">
                    {cat.description}
                  </p>
                </div>

                <div className="pt-3.5 border-t border-[#E7E3DB] dark:border-[#2C2B26] flex flex-wrap gap-1.5">
                  {cat.topics.map((topic) => (
                    <span
                      key={topic}
                      className="text-xs font-medium px-2 py-0.5 bg-[#F8F7F3] dark:bg-[#141412] border border-[#E7E3DB] dark:border-[#2C2B26] text-[#77746D] dark:text-[#A6A39B]"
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

      {/* 2. Prominent Featured Story Spread (Text-First Magazine Layout) */}
      {activeCategory === "all" && articleQuery.trim() === "" && leadFeatured && (
        <div>
          <div className="pb-4 mb-8 border-b-2 border-[#252522] dark:border-[#3A3934] flex items-end justify-between">
            <div>
              <span className="font-heading text-xs uppercase tracking-[0.12em] text-[#C87550] font-bold block mb-1">
                Featured Dispatch
              </span>
              <h2 className="font-heading text-[28px] sm:text-[34px] font-extrabold text-[#252522] dark:text-[#F8F7F3]">
                Editor&apos;s Highlights
              </h2>
            </div>
            <span className="hidden sm:inline font-heading text-xs font-semibold text-[#85866A]">
              Selected Reading
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Lead Story */}
            <article className="lg:col-span-7 group bg-[#FFFFFF] dark:bg-[#1B1B18] border border-[#E7E3DB] dark:border-[#2C2B26] border-t-4 border-t-[#C87550] p-7 sm:p-10">
              <div className="flex flex-wrap items-center gap-2.5 font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#77746D] dark:text-[#A6A39B] mb-4">
                <span className="text-[#C87550]">{leadFeatured.category}</span>
                <span>·</span>
                <span>{leadFeatured.publishedDate}</span>
                <span>·</span>
                <span>{leadFeatured.readTime}</span>
              </div>

              <h3 className="font-heading text-[28px] sm:text-[34px] font-extrabold text-[#252522] dark:text-[#F8F7F3] group-hover:text-[#C87550] transition-colors mb-4 leading-[1.15]">
                <Link href={`/articles/${leadFeatured.slug}`}>{leadFeatured.title}</Link>
              </h3>

              <p className="text-base sm:text-[17px] text-[#77746D] dark:text-[#A6A39B] leading-[1.72] mb-6">
                {leadFeatured.subtitle || leadFeatured.excerpt}
              </p>

              {leadFeatured.sections[0]?.body[0] && (
                <blockquote className="pl-5 border-l-2 border-[#85866A] text-sm sm:text-[15px] text-[#252522]/90 dark:text-[#F8F7F3]/90 leading-[1.7] mb-6 line-clamp-3">
                  {leadFeatured.sections[0].body[0]}
                </blockquote>
              )}

              <div className="pt-5 border-t border-[#E7E3DB] dark:border-[#2C2B26] flex items-center justify-between text-[13px]">
                <span className="font-heading font-semibold text-[#77746D] dark:text-[#A6A39B]">
                  By {leadFeatured.author.name}
                </span>
                <Link
                  href={`/articles/${leadFeatured.slug}`}
                  className="font-heading font-bold text-[#252522] dark:text-[#F8F7F3] group-hover:text-[#C87550] underline underline-offset-4 decoration-[#E7E3DB] group-hover:decoration-[#C87550] inline-flex items-center gap-1 transition-colors"
                >
                  <span>Read feature</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </article>

            {/* Stacked Side Highlights */}
            <div className="lg:col-span-5 border-t border-[#252522] dark:border-[#3A3934] divide-y divide-[#E7E3DB] dark:divide-[#2C2B26]">
              {sideFeatured.map((article, idx) => (
                <article key={article.slug} className="group py-6 first:pt-5 last:pb-0">
                  <div className="flex items-start gap-4">
                    <span className="font-heading text-2xl font-extrabold text-[#C87550]/85 leading-none pt-0.5 shrink-0">
                      0{idx + 2}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2 font-heading text-xs uppercase tracking-[0.08em] font-bold text-[#85866A] mb-2">
                        <span className="text-[#C87550]">{article.category}</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h3 className="font-heading text-[20px] sm:text-[22px] font-bold text-[#252522] dark:text-[#F8F7F3] group-hover:text-[#C87550] group-hover:underline underline-offset-4 transition-colors mb-2 leading-snug">
                        <Link href={`/articles/${article.slug}`}>{article.title}</Link>
                      </h3>
                      <p className="text-[15px] text-[#77746D] dark:text-[#A6A39B] leading-[1.68] mb-3">
                        {article.subtitle || article.excerpt}
                      </p>
                      <span className="text-xs font-heading font-semibold text-[#77746D]">
                        {article.publishedDate}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 3. Complete Filterable Articles Index (Editorial Broadsheet List) */}
      <div id="articles" className="pt-4 scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 mb-6 border-b-2 border-[#252522] dark:border-[#3A3934]">
          <div>
            <span className="font-heading text-xs uppercase tracking-[0.12em] text-[#C87550] font-bold block mb-1">
              Complete Collection · {articles.length} Articles
            </span>
            <h2 className="font-heading text-[28px] sm:text-[34px] font-extrabold text-[#252522] dark:text-[#F8F7F3]">
              {activeCategoryMeta
                ? `${activeCategoryMeta.label} (${filteredArticles.length})`
                : `All Published Articles (${filteredArticles.length})`}
            </h2>
            {activeCategoryMeta && (
              <p className="text-[15px] text-[#77746D] dark:text-[#A6A39B] mt-1.5 max-w-2xl">
                {activeCategoryMeta.description}
              </p>
            )}
          </div>

          <div className="relative w-full md:w-80">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Search className="w-4 h-4 text-[#85866A]" />
            </div>
            <input
              type="search"
              value={articleQuery}
              onChange={(e) => setArticleQuery(e.target.value)}
              placeholder="Search articles by keyword..."
              aria-label="Search articles by keyword"
              className="w-full pl-10 pr-9 py-2.5 border border-[#E7E3DB] dark:border-[#2C2B26] bg-[#FFFFFF] dark:bg-[#1B1B18] text-sm text-[#252522] dark:text-[#F8F7F3] placeholder-[#77746D] focus:outline-hidden focus:border-[#C87550]"
            />
            {articleQuery && (
              <button
                type="button"
                onClick={() => setArticleQuery("")}
                aria-label="Clear article search"
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#77746D] hover:text-[#252522] dark:hover:text-[#F8F7F3] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 pb-8 border-b border-[#E7E3DB] dark:border-[#2C2B26]">
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            className={`px-4 py-2 font-heading text-xs uppercase tracking-[0.08em] font-bold transition-colors cursor-pointer ${
              activeCategory === "all"
                ? "bg-[#252522] dark:bg-[#F8F7F3] text-[#F8F7F3] dark:text-[#252522]"
                : "bg-[#FFFFFF] dark:bg-[#1B1B18] border border-[#E7E3DB] dark:border-[#2C2B26] text-[#77746D] dark:text-[#A6A39B] hover:border-[#C87550] hover:text-[#252522] dark:hover:text-[#F8F7F3]"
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
                className={`px-4 py-2 font-heading text-xs uppercase tracking-[0.08em] font-bold transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#252522] dark:bg-[#F8F7F3] text-[#F8F7F3] dark:text-[#252522]"
                    : "bg-[#FFFFFF] dark:bg-[#1B1B18] border border-[#E7E3DB] dark:border-[#2C2B26] text-[#77746D] dark:text-[#A6A39B] hover:border-[#C87550] hover:text-[#252522] dark:hover:text-[#F8F7F3]"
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
              className="ml-auto font-heading text-xs font-bold text-[#C87550] hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>

        {filteredArticles.length === 0 ? (
          <div className="py-16 px-6 text-center bg-[#FFFFFF] dark:bg-[#1B1B18] border border-[#E7E3DB] dark:border-[#2C2B26] mt-6">
            <span className="font-heading text-xs uppercase tracking-[0.12em] text-[#C87550] font-bold block mb-2">
              No Matches
            </span>
            <p className="font-heading text-xl font-bold text-[#252522] dark:text-[#F8F7F3] mb-1">
              No matching articles found
            </p>
            <p className="text-sm text-[#77746D] dark:text-[#A6A39B] mb-5">
              Clear your search filter or reset category selection to view all {articles.length} articles.
            </p>
            <button
              type="button"
              onClick={() => {
                setArticleQuery("");
                setActiveCategory("all");
              }}
              className="px-5 py-2.5 bg-[#252522] dark:bg-[#F8F7F3] text-[#F8F7F3] dark:text-[#252522] font-heading text-xs uppercase tracking-[0.1em] font-bold hover:bg-[#C87550] dark:hover:bg-[#C87550] dark:hover:text-white transition-colors cursor-pointer"
            >
              Show All Articles
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#E7E3DB] dark:divide-[#2C2B26] bg-[#FFFFFF] dark:bg-[#1B1B18] border-x border-b border-[#E7E3DB] dark:border-[#2C2B26] px-6 sm:px-8">
            {filteredArticles.map((article, idx) => (
              <article
                key={article.slug}
                className="group py-7 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-baseline transition-colors"
              >
                {/* Left Metadata Column */}
                <div className="lg:col-span-3 flex lg:flex-col items-center lg:items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="font-heading text-xs font-bold text-[#C87550]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#85866A]">
                      {article.category}
                    </span>
                  </div>
                  <div className="text-xs font-heading font-medium text-[#77746D] dark:text-[#A6A39B]">
                    {article.publishedDate} · {article.readTime}
                  </div>
                </div>

                {/* Middle Headline & Summary */}
                <div className="lg:col-span-7">
                  <h3 className="font-heading text-[20px] sm:text-[23px] font-bold text-[#252522] dark:text-[#F8F7F3] group-hover:text-[#C87550] group-hover:underline underline-offset-4 decoration-[#C87550]/60 transition-colors leading-snug mb-2">
                    <Link href={`/articles/${article.slug}`}>{article.title}</Link>
                  </h3>
                  <p className="text-[15px] sm:text-base text-[#77746D] dark:text-[#A6A39B] leading-[1.68] line-clamp-2">
                    {article.subtitle || article.excerpt}
                  </p>
                </div>

                {/* Right Read CTA */}
                <div className="lg:col-span-2 lg:text-right">
                  <Link
                    href={`/articles/${article.slug}`}
                    className="font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#252522] dark:text-[#F8F7F3] group-hover:text-[#C87550] inline-flex items-center gap-1 transition-colors"
                  >
                    <span>Read article</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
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
