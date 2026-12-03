"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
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

  const activeCategoryMeta = TECH_ARTICLE_SUBCATEGORIES.find(
    (c) => c.id === activeCategory
  );

  return (
    <div className="space-y-16">
      {/* 1. Three Editorial Category Desks inside Tech Articles */}
      <div>
        <div className="pb-4 mb-6 border-b border-[#E7E3DB] dark:border-[#2B2924]">
          <span className="font-heading text-xs uppercase tracking-[0.08em] text-[#C87550] font-semibold block mb-1">
            Editorial Coverage Inside Tech Articles
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#252522] dark:text-[#F2EFE9]">
            Three Editorial Pillars
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {TECH_ARTICLE_SUBCATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(isSelected ? "all" : cat.id)}
                className={`text-left p-6 bg-[#FFFFFF] dark:bg-[#1B1A17] border transition-colors flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? "border-[#C87550] ring-1 ring-[#C87550]/40"
                    : "border-[#E7E3DB] dark:border-[#2B2924] hover:border-[#C87550]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-heading text-[11px] uppercase tracking-[0.08em] text-[#C87550] font-semibold">
                      {cat.eyebrow}
                    </span>
                    <span className="text-xs font-heading font-semibold px-2 py-0.5 bg-[#EEEAE2] dark:bg-[#24221E] text-[#252522] dark:text-[#F2EFE9]">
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

                <div className="pt-3 border-t border-[#E7E3DB] dark:border-[#2B2924] flex flex-wrap gap-1.5">
                  {cat.topics.map((topic) => (
                    <span
                      key={topic}
                      className="text-[11px] font-medium px-2 py-0.5 bg-[#F8F7F3] dark:bg-[#141412] border border-[#E7E3DB] dark:border-[#2B2924] text-[#5E5B54] dark:text-[#B5B1A8]"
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

      {/* 2. Featured Articles Across All Three Categories */}
      {activeCategory === "all" && articleQuery.trim() === "" && featuredArticles.length > 0 && (
        <div className="pt-6 border-t border-[#E7E3DB] dark:border-[#2B2924]">
          <div className="pb-4 mb-6 border-b border-[#E7E3DB] dark:border-[#2B2924]">
            <span className="font-heading text-xs uppercase tracking-[0.08em] text-[#C87550] font-semibold block mb-1">
              Highlights
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#252522] dark:text-[#F2EFE9]">
              Featured Tech Articles
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredArticles.map((article) => (
              <article
                key={article.slug}
                className="group bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] border-t-2 border-t-[#C87550] p-6 hover:border-[#C87550] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-heading text-[11px] uppercase tracking-[0.08em] font-medium text-[#5E5B54] dark:text-[#B5B1A8] mb-2.5">
                    <span className="text-[#C87550] font-semibold">{article.category}</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors mb-2 leading-snug">
                    <Link href={`/articles/${article.slug}`}>{article.title}</Link>
                  </h3>
                  <p className="text-sm text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.65] line-clamp-3">
                    {article.subtitle || article.excerpt}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-[#E7E3DB] dark:border-[#2B2924] flex items-center justify-between text-xs">
                  <span className="font-medium text-[#5E5B54] dark:text-[#B5B1A8]">
                    {article.publishedDate}
                  </span>
                  <Link
                    href={`/articles/${article.slug}`}
                    className="font-heading font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550]"
                  >
                    Read article &rarr;
                  </Link>
                </div>
              </article>
            ))}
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

          <div className="w-full md:w-72">
            <input
              type="search"
              value={articleQuery}
              onChange={(e) => setArticleQuery(e.target.value)}
              placeholder="Search articles by keyword..."
              aria-label="Search articles by keyword"
              className="w-full px-3.5 py-2 rounded-[4px] border border-[#E7E3DB] dark:border-[#2B2924] bg-[#FFFFFF] dark:bg-[#1B1A17] text-sm text-[#252522] dark:text-[#F2EFE9] placeholder-[#5E5B54] dark:placeholder-[#B5B1A8] focus:outline-hidden focus:border-[#C87550]"
            />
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
        </div>

        {filteredArticles.length === 0 ? (
          <div className="p-10 text-center bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924]">
            <p className="font-heading text-base font-semibold text-[#252522] dark:text-[#F2EFE9] mb-1">
              No matching articles found
            </p>
            <p className="text-sm text-[#5E5B54] dark:text-[#B5B1A8] mb-4">
              Clear your search filter or reset category selection to view all {articles.length} articles.
            </p>
            <button
              type="button"
              onClick={() => {
                setArticleQuery("");
                setActiveCategory("all");
              }}
              className="px-4 py-2 rounded-[4px] bg-[#252522] dark:bg-[#F2EFE9] text-[#F8F7F3] dark:text-[#141412] font-heading text-xs font-semibold cursor-pointer"
            >
              Show All Articles
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <article
                key={article.slug}
                className="group bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] p-6 hover:border-[#C87550] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-heading text-[11px] uppercase tracking-[0.08em] font-medium text-[#5E5B54] dark:text-[#B5B1A8] mb-2.5">
                    <span className="text-[#C87550] font-semibold">{article.category}</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors mb-2 leading-snug">
                    <Link href={`/articles/${article.slug}`}>{article.title}</Link>
                  </h3>
                  <p className="text-sm text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.65] line-clamp-3">
                    {article.subtitle || article.excerpt}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-[#E7E3DB] dark:border-[#2B2924] flex items-center justify-between text-xs">
                  <span className="font-medium text-[#5E5B54] dark:text-[#B5B1A8]">
                    {article.publishedDate}
                  </span>
                  <Link
                    href={`/articles/${article.slug}`}
                    className="font-heading font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550]"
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
