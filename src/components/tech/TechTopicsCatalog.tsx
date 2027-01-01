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
        <div className="pb-4 mb-6 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#2563EB] dark:text-blue-400 font-semibold block mb-1">
              Publication Desks
            </span>
            <h2 className="font-heading text-[28px] sm:text-[32px] font-extrabold text-slate-900 dark:text-slate-100">
              Three Editorial Pillars
            </h2>
          </div>
          <span className="text-xs font-heading font-semibold text-slate-600 dark:text-slate-400">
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
                className={`text-left p-7 rounded-2xl bg-white dark:bg-slate-900 border editorial-card flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? "border-[#2563EB] ring-2 ring-blue-200/70"
                    : "border-slate-200 dark:border-slate-800 hover:border-blue-200"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#2563EB] dark:text-blue-400 font-semibold">
                      0{idx + 1} · {cat.eyebrow}
                    </span>
                    <span className="text-xs font-heading font-bold px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-slate-900 dark:text-slate-100">
                      {categoryCounts[cat.id]} Articles
                    </span>
                  </div>

                  <h3 className="font-heading text-[21px] sm:text-[23px] font-bold text-slate-900 dark:text-slate-100 mb-2">
                    {cat.label}
                  </h3>

                  <p className="text-[15px] text-slate-600 dark:text-slate-400 leading-[1.68] mb-5">
                    {cat.description}
                  </p>
                </div>

                <div className="pt-3.5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-1.5">
                  {cat.topics.map((topic) => (
                    <span
                      key={topic}
                      className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-slate-50/70 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        {/* Direct Indexable Topic Hub Links */}
        <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-3 text-xs">
          <span className="font-mono uppercase tracking-[0.08em] text-slate-600 dark:text-slate-400 font-semibold">
            Topic Hub Pages:
          </span>
          {TECH_ARTICLE_SUBCATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/category/${cat.id}`}
              className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-200 hover:text-[#2563EB] font-heading font-semibold text-slate-900 dark:text-slate-100 inline-flex items-center gap-1 transition-colors"
            >
              <span>{cat.label}</span>
              <ArrowUpRight className="w-3 h-3" />
            </Link>
          ))}
        </div>
      </div>

      {/* 2. Prominent Featured Story Spread */}
      {activeCategory === "all" && articleQuery.trim() === "" && leadFeatured && (
        <div>
          <div className="pb-4 mb-8 border-b border-slate-200 dark:border-slate-800 flex items-end justify-between">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#2563EB] dark:text-blue-400 font-semibold block mb-1">
                Featured Dispatch
              </span>
              <h2 className="font-heading text-[28px] sm:text-[34px] font-extrabold text-slate-900 dark:text-slate-100">
                Editor&apos;s Highlights
              </h2>
            </div>
            <span className="hidden sm:inline font-heading text-xs font-semibold text-slate-600">
              Selected Reading
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Lead Story */}
            <article className="lg:col-span-7 group rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 border-t-4 border-t-[#2563EB] p-7 sm:p-10 editorial-card">
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs uppercase tracking-[0.08em] font-semibold text-slate-600 dark:text-slate-400 mb-4">
                <span className="px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-[#2563EB] dark:text-blue-400">
                  {leadFeatured.category}
                </span>
                <span>·</span>
                <span>{leadFeatured.publishedDate}</span>
                <span>·</span>
                <span>{leadFeatured.readTime}</span>
              </div>

              <h3 className="font-heading text-[28px] sm:text-[34px] font-extrabold text-slate-900 dark:text-slate-100 group-hover:text-[#2563EB] dark:group-hover:text-blue-400 transition-colors mb-4 leading-[1.15]">
                <Link href={`/articles/${leadFeatured.slug}`}>{leadFeatured.title}</Link>
              </h3>

              <p className="text-base sm:text-[17px] text-slate-600 dark:text-slate-400 leading-[1.72] mb-6">
                {leadFeatured.subtitle || leadFeatured.excerpt}
              </p>

              {leadFeatured.sections[0]?.body[0] && (
                <blockquote className="pl-5 border-l-2 border-blue-200 text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-[1.7] mb-6 line-clamp-3">
                  {leadFeatured.sections[0].body[0]}
                </blockquote>
              )}

              <div className="pt-5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[13px]">
                <span className="font-heading font-semibold text-slate-600 dark:text-slate-400">
                  By {leadFeatured.author.name}
                </span>
                <Link
                  href={`/articles/${leadFeatured.slug}`}
                  className="font-heading font-bold text-slate-900 dark:text-slate-100 group-hover:text-[#2563EB] dark:group-hover:text-blue-400 inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Read feature</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </article>

            {/* Stacked Side Highlights */}
            <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 divide-y divide-slate-200/80 dark:divide-slate-800">
              {sideFeatured.map((article, idx) => (
                <article key={article.slug} className="group py-6 first:pt-1 last:pb-1">
                  <div className="flex items-start gap-4">
                    <span className="font-heading text-2xl font-extrabold text-[#2563EB] dark:text-blue-400 leading-none pt-0.5 shrink-0">
                      0{idx + 2}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2 font-mono text-xs uppercase tracking-[0.08em] font-semibold text-slate-600 dark:text-slate-400 mb-2">
                        <span className="text-[#2563EB] dark:text-blue-400">{article.category}</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h3 className="font-heading text-[20px] sm:text-[22px] font-bold text-slate-900 dark:text-slate-100 group-hover:text-[#2563EB] dark:group-hover:text-blue-400 transition-colors mb-2 leading-snug">
                        <Link href={`/articles/${article.slug}`}>{article.title}</Link>
                      </h3>
                      <p className="text-[15px] text-slate-600 dark:text-slate-400 leading-[1.68] mb-3">
                        {article.subtitle || article.excerpt}
                      </p>
                      <span className="text-xs font-heading font-semibold text-slate-600">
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
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 mb-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#2563EB] dark:text-blue-400 font-semibold block mb-1">
              Complete Collection · {articles.length} Articles
            </span>
            <h2 className="font-heading text-[28px] sm:text-[34px] font-extrabold text-slate-900 dark:text-slate-100">
              {activeCategoryMeta
                ? `${activeCategoryMeta.label} (${filteredArticles.length})`
                : `All Published Articles (${filteredArticles.length})`}
            </h2>
            {activeCategoryMeta && (
              <p className="text-[15px] text-slate-600 dark:text-slate-400 mt-1.5 max-w-2xl">
                {activeCategoryMeta.description}
              </p>
            )}
          </div>

          <div className="relative w-full md:w-80">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Search className="w-4 h-4 text-slate-600" />
            </div>
            <input
              type="search"
              value={articleQuery}
              onChange={(e) => setArticleQuery(e.target.value)}
              placeholder="Search articles by keyword..."
              aria-label="Search articles by keyword"
              className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-hidden focus:border-[#2563EB]"
            />
            {articleQuery && (
              <button
                type="button"
                onClick={() => setArticleQuery("")}
                aria-label="Clear article search"
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-600 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 pb-6">
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            className={`px-4 py-2 rounded-xl font-heading text-xs uppercase tracking-[0.08em] font-bold transition-colors cursor-pointer ${
              activeCategory === "all"
                ? "bg-[#2563EB] text-white"
                : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-blue-200 hover:text-slate-900 dark:hover:text-white"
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
                className={`px-4 py-2 rounded-xl font-heading text-xs uppercase tracking-[0.08em] font-bold transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#527D9D] text-white"
                    : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-blue-200 hover:text-slate-900 dark:hover:text-white"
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
              className="ml-auto font-heading text-xs font-bold text-[#2563EB] dark:text-blue-400 hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>

        {filteredArticles.length === 0 ? (
          <div className="py-16 px-6 text-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 mt-2">
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#2563EB] dark:text-blue-400 font-bold block mb-2">
              No Matches
            </span>
            <p className="font-heading text-xl font-bold text-slate-900 dark:text-slate-100 mb-1">
              No matching articles found
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-5">
              Clear your search filter or reset category selection to view all {articles.length} articles.
            </p>
            <button
              type="button"
              onClick={() => {
                setArticleQuery("");
                setActiveCategory("all");
              }}
              className="px-5 py-2.5 rounded-xl bg-[#2563EB] text-white font-heading text-xs uppercase tracking-[0.08em] font-bold hover:bg-[#1D4ED8] transition-colors cursor-pointer"
            >
              Show All Articles
            </button>
          </div>
        ) : (
          <div className="rounded-2xl divide-y divide-slate-200/80 dark:divide-slate-800 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-6 sm:px-8">
            {filteredArticles.map((article, idx) => (
              <article
                key={article.slug}
                className="group py-7 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-baseline transition-colors"
              >
                {/* Left Metadata Column */}
                <div className="lg:col-span-3 flex lg:flex-col items-center lg:items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="font-heading text-xs font-bold text-[#2563EB] dark:text-blue-400">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="font-mono text-xs uppercase tracking-[0.08em] font-semibold text-slate-600 dark:text-slate-400">
                      {article.category}
                    </span>
                  </div>
                  <div className="text-xs font-heading font-medium text-slate-600">
                    {article.publishedDate} · {article.readTime}
                  </div>
                </div>

                {/* Middle Headline & Summary */}
                <div className="lg:col-span-7">
                  <h3 className="font-heading text-[20px] sm:text-[23px] font-bold text-slate-900 dark:text-slate-100 group-hover:text-[#2563EB] dark:group-hover:text-blue-400 transition-colors leading-snug mb-2">
                    <Link href={`/articles/${article.slug}`}>{article.title}</Link>
                  </h3>
                  <p className="text-[15px] sm:text-base text-slate-600 dark:text-slate-400 leading-[1.68] line-clamp-2">
                    {article.subtitle || article.excerpt}
                  </p>
                </div>

                {/* Right Read CTA */}
                <div className="lg:col-span-2 lg:text-right">
                  <Link
                    href={`/articles/${article.slug}`}
                    className="font-heading text-xs uppercase tracking-[0.08em] font-bold text-slate-900 dark:text-slate-100 group-hover:text-[#2563EB] dark:group-hover:text-blue-400 inline-flex items-center gap-1.5 transition-colors"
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
