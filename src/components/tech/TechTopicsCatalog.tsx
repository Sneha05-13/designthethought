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
      {/* 1. Three Editorial Desks */}
      <div>
        <div className="pb-4 mb-6 border-b border-[#DFE3EE] dark:border-[#252A3B] flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="font-heading text-xs uppercase tracking-[0.12em] text-[#2B4EFF] dark:text-[#5D7BFF] font-bold block mb-1">
              Publication Desks
            </span>
            <h2 className="font-heading text-[28px] sm:text-[32px] font-extrabold text-[#161822] dark:text-[#F5F6FA]">
              Three Editorial Pillars
            </h2>
          </div>
          <span className="text-xs font-heading font-semibold text-[#5E6270] dark:text-[#9BA1B4]">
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
                className={`text-left p-7 rounded-2xl bg-[#FFFFFF] dark:bg-[#151822] border editorial-card flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? "border-[#2B4EFF] ring-2 ring-[#2B4EFF]/20"
                    : "border-[#DFE3EE] dark:border-[#252A3B] hover:border-[#2B4EFF]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-heading text-xs uppercase tracking-[0.12em] text-[#2B4EFF] dark:text-[#5D7BFF] font-bold">
                      0{idx + 1} · {cat.eyebrow}
                    </span>
                    <span className="text-xs font-heading font-bold px-2.5 py-0.5 rounded-full bg-[#ECEFF5] dark:bg-[#1D2130] text-[#5E6270] dark:text-[#9BA1B4]">
                      {categoryCounts[cat.id]} Articles
                    </span>
                  </div>

                  <h3 className="font-heading text-[21px] sm:text-[23px] font-bold text-[#161822] dark:text-[#F5F6FA] mb-2">
                    {cat.label}
                  </h3>

                  <p className="text-[15px] text-[#5E6270] dark:text-[#9BA1B4] leading-[1.68] mb-5">
                    {cat.description}
                  </p>
                </div>

                <div className="pt-3.5 border-t border-[#DFE3EE] dark:border-[#252A3B] flex flex-wrap gap-1.5">
                  {cat.topics.map((topic) => (
                    <span
                      key={topic}
                      className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-[#F7F8FA] dark:bg-[#0E1016] border border-[#DFE3EE] dark:border-[#252A3B] text-[#5E6270] dark:text-[#9BA1B4]"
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

      {/* 2. Prominent Featured Story Spread */}
      {activeCategory === "all" && articleQuery.trim() === "" && leadFeatured && (
        <div>
          <div className="pb-4 mb-8 border-b border-[#DFE3EE] dark:border-[#252A3B] flex items-end justify-between">
            <div>
              <span className="font-heading text-xs uppercase tracking-[0.12em] text-[#2B4EFF] dark:text-[#5D7BFF] font-bold block mb-1">
                Featured Dispatch
              </span>
              <h2 className="font-heading text-[28px] sm:text-[34px] font-extrabold text-[#161822] dark:text-[#F5F6FA]">
                Editor&apos;s Highlights
              </h2>
            </div>
            <span className="hidden sm:inline font-heading text-xs font-semibold text-[#7C8191]">
              Selected Reading
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Lead Story */}
            <article className="lg:col-span-7 group rounded-2xl bg-[#FFFFFF] dark:bg-[#151822] border border-[#DFE3EE] dark:border-[#252A3B] border-t-4 border-t-[#2B4EFF] p-7 sm:p-10 editorial-card">
              <div className="flex flex-wrap items-center gap-2.5 font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#5E6270] dark:text-[#9BA1B4] mb-4">
                <span className="px-2.5 py-0.5 rounded-full bg-[#2B4EFF]/10 text-[#2B4EFF] dark:text-[#5D7BFF]">
                  {leadFeatured.category}
                </span>
                <span>·</span>
                <span>{leadFeatured.publishedDate}</span>
                <span>·</span>
                <span>{leadFeatured.readTime}</span>
              </div>

              <h3 className="font-heading text-[28px] sm:text-[34px] font-extrabold text-[#161822] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] transition-colors mb-4 leading-[1.15]">
                <Link href={`/articles/${leadFeatured.slug}`}>{leadFeatured.title}</Link>
              </h3>

              <p className="text-base sm:text-[17px] text-[#5E6270] dark:text-[#9BA1B4] leading-[1.72] mb-6">
                {leadFeatured.subtitle || leadFeatured.excerpt}
              </p>

              {leadFeatured.sections[0]?.body[0] && (
                <blockquote className="pl-5 border-l-2 border-[#6D4AFF] text-sm sm:text-[15px] text-[#161822]/90 dark:text-[#F5F6FA]/90 leading-[1.7] mb-6 line-clamp-3">
                  {leadFeatured.sections[0].body[0]}
                </blockquote>
              )}

              <div className="pt-5 border-t border-[#DFE3EE] dark:border-[#252A3B] flex items-center justify-between text-[13px]">
                <span className="font-heading font-semibold text-[#5E6270] dark:text-[#9BA1B4]">
                  By {leadFeatured.author.name}
                </span>
                <Link
                  href={`/articles/${leadFeatured.slug}`}
                  className="font-heading font-bold text-[#161822] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Read feature</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </article>

            {/* Stacked Side Highlights */}
            <div className="lg:col-span-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#151822] border border-[#DFE3EE] dark:border-[#252A3B] p-6 sm:p-8 divide-y divide-[#DFE3EE] dark:divide-[#252A3B]">
              {sideFeatured.map((article, idx) => (
                <article key={article.slug} className="group py-6 first:pt-1 last:pb-1">
                  <div className="flex items-start gap-4">
                    <span className="font-heading text-2xl font-extrabold text-[#2B4EFF] dark:text-[#5D7BFF] leading-none pt-0.5 shrink-0">
                      0{idx + 2}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2 font-heading text-xs uppercase tracking-[0.08em] font-bold text-[#5E6270] dark:text-[#9BA1B4] mb-2">
                        <span className="text-[#2B4EFF] dark:text-[#5D7BFF]">{article.category}</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h3 className="font-heading text-[20px] sm:text-[22px] font-bold text-[#161822] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] transition-colors mb-2 leading-snug">
                        <Link href={`/articles/${article.slug}`}>{article.title}</Link>
                      </h3>
                      <p className="text-[15px] text-[#5E6270] dark:text-[#9BA1B4] leading-[1.68] mb-3">
                        {article.subtitle || article.excerpt}
                      </p>
                      <span className="text-xs font-heading font-semibold text-[#7C8191]">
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

      {/* 3. Complete Filterable Articles Index */}
      <div id="articles" className="pt-4 scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 mb-6 border-b border-[#DFE3EE] dark:border-[#252A3B]">
          <div>
            <span className="font-heading text-xs uppercase tracking-[0.12em] text-[#2B4EFF] dark:text-[#5D7BFF] font-bold block mb-1">
              Complete Collection · {articles.length} Articles
            </span>
            <h2 className="font-heading text-[28px] sm:text-[34px] font-extrabold text-[#161822] dark:text-[#F5F6FA]">
              {activeCategoryMeta
                ? `${activeCategoryMeta.label} (${filteredArticles.length})`
                : `All Published Articles (${filteredArticles.length})`}
            </h2>
            {activeCategoryMeta && (
              <p className="text-[15px] text-[#5E6270] dark:text-[#9BA1B4] mt-1.5 max-w-2xl">
                {activeCategoryMeta.description}
              </p>
            )}
          </div>

          <div className="relative w-full md:w-80">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Search className="w-4 h-4 text-[#7C8191]" />
            </div>
            <input
              type="search"
              value={articleQuery}
              onChange={(e) => setArticleQuery(e.target.value)}
              placeholder="Search articles by keyword..."
              aria-label="Search articles by keyword"
              className="w-full pl-10 pr-9 py-2.5 rounded-full border border-[#DFE3EE] dark:border-[#252A3B] bg-[#FFFFFF] dark:bg-[#151822] text-sm text-[#161822] dark:text-[#F5F6FA] placeholder-[#7C8191] focus:outline-hidden focus:border-[#2B4EFF]"
            />
            {articleQuery && (
              <button
                type="button"
                onClick={() => setArticleQuery("")}
                aria-label="Clear article search"
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#5E6270] hover:text-[#161822] dark:hover:text-[#F5F6FA] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 pb-6">
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            className={`px-4 py-2 rounded-full font-heading text-xs uppercase tracking-[0.08em] font-bold transition-colors cursor-pointer ${
              activeCategory === "all"
                ? "bg-[#161822] dark:bg-[#F5F6FA] text-white dark:text-[#161822]"
                : "bg-[#FFFFFF] dark:bg-[#151822] border border-[#DFE3EE] dark:border-[#252A3B] text-[#5E6270] dark:text-[#9BA1B4] hover:border-[#2B4EFF] hover:text-[#161822] dark:hover:text-[#F5F6FA]"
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
                className={`px-4 py-2 rounded-full font-heading text-xs uppercase tracking-[0.08em] font-bold transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#2B4EFF] text-white"
                    : "bg-[#FFFFFF] dark:bg-[#151822] border border-[#DFE3EE] dark:border-[#252A3B] text-[#5E6270] dark:text-[#9BA1B4] hover:border-[#2B4EFF] hover:text-[#161822] dark:hover:text-[#F5F6FA]"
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
              className="ml-auto font-heading text-xs font-bold text-[#2B4EFF] dark:text-[#5D7BFF] hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>

        {filteredArticles.length === 0 ? (
          <div className="py-16 px-6 text-center rounded-2xl bg-[#FFFFFF] dark:bg-[#151822] border border-[#DFE3EE] dark:border-[#252A3B] mt-2">
            <span className="font-heading text-xs uppercase tracking-[0.12em] text-[#2B4EFF] dark:text-[#5D7BFF] font-bold block mb-2">
              No Matches
            </span>
            <p className="font-heading text-xl font-bold text-[#161822] dark:text-[#F5F6FA] mb-1">
              No matching articles found
            </p>
            <p className="text-sm text-[#5E6270] dark:text-[#9BA1B4] mb-5">
              Clear your search filter or reset category selection to view all {articles.length} articles.
            </p>
            <button
              type="button"
              onClick={() => {
                setArticleQuery("");
                setActiveCategory("all");
              }}
              className="px-5 py-2.5 rounded-full bg-[#161822] dark:bg-[#F5F6FA] text-white dark:text-[#161822] font-heading text-xs uppercase tracking-[0.1em] font-bold hover:bg-[#2B4EFF] dark:hover:bg-[#2B4EFF] dark:hover:text-white transition-colors cursor-pointer"
            >
              Show All Articles
            </button>
          </div>
        ) : (
          <div className="rounded-2xl divide-y divide-[#DFE3EE] dark:divide-[#252A3B] bg-[#FFFFFF] dark:bg-[#151822] border border-[#DFE3EE] dark:border-[#252A3B] px-6 sm:px-8">
            {filteredArticles.map((article, idx) => (
              <article
                key={article.slug}
                className="group py-7 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-baseline transition-colors"
              >
                {/* Left Metadata Column */}
                <div className="lg:col-span-3 flex lg:flex-col items-center lg:items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="font-heading text-xs font-bold text-[#2B4EFF] dark:text-[#5D7BFF]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#5E6270] dark:text-[#9BA1B4]">
                      {article.category}
                    </span>
                  </div>
                  <div className="text-xs font-heading font-medium text-[#7C8191]">
                    {article.publishedDate} · {article.readTime}
                  </div>
                </div>

                {/* Middle Headline & Summary */}
                <div className="lg:col-span-7">
                  <h3 className="font-heading text-[20px] sm:text-[23px] font-bold text-[#161822] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] transition-colors leading-snug mb-2">
                    <Link href={`/articles/${article.slug}`}>{article.title}</Link>
                  </h3>
                  <p className="text-[15px] sm:text-base text-[#5E6270] dark:text-[#9BA1B4] leading-[1.68] line-clamp-2">
                    {article.subtitle || article.excerpt}
                  </p>
                </div>

                {/* Right Read CTA */}
                <div className="lg:col-span-2 lg:text-right">
                  <Link
                    href={`/articles/${article.slug}`}
                    className="font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#161822] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] inline-flex items-center gap-1.5 transition-colors"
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
