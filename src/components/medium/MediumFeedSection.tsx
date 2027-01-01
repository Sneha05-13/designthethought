"use client";

import React, { useState } from "react";
import { ArrowUpRight, RefreshCw, AlertCircle } from "lucide-react";
import MediumArticleCard from "@/components/medium/MediumArticleCard";
import {
  MEDIUM_PROFILE_URL,
  type MediumArticle,
  type WebsiteSectionId,
} from "@/lib/mediumTypes";

interface MediumFeedSectionProps {
  initialPosts: MediumArticle[];
  initialError?: string | null;
  section: WebsiteSectionId | "all";
  eyebrow?: string;
  heading: string;
  subheading?: string;
  limit?: number;
  variant?: "default" | "featured-split";
  band?: "white" | "soft" | "pale";
}

const bandClasses: Record<NonNullable<MediumFeedSectionProps["band"]>, string> = {
  white: "bg-white dark:bg-slate-900",
  soft: "bg-slate-50/80 dark:bg-slate-900",
  pale: "bg-slate-50/70 dark:bg-slate-950",
};

export default function MediumFeedSection({
  initialPosts,
  initialError = null,
  section,
  eyebrow = "Live From Medium",
  heading,
  subheading,
  limit,
  variant = "default",
  band = "white",
}: MediumFeedSectionProps) {
  const [posts, setPosts] = useState<MediumArticle[]>(initialPosts);
  const [error, setError] = useState<string | null>(initialError);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const visiblePosts = typeof limit === "number" ? posts.slice(0, limit) : posts;
  const leadPost = variant === "featured-split" ? visiblePosts[0] : null;
  const gridPosts = variant === "featured-split" ? visiblePosts.slice(1) : visiblePosts;

  const handleRefresh = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/medium?section=${encodeURIComponent(section)}&refresh=1`, {
        cache: "no-store",
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Unable to fetch latest Medium articles.");
      }
      setPosts(data.posts || []);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to refresh Medium feed.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className={`w-full border-t border-slate-200 dark:border-slate-800 ${bandClasses[band]} transition-colors`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-6 mb-8 border-b border-slate-200 dark:border-slate-800 gap-4">
          <div>
            <span className="inline-block font-mono text-[11px] uppercase tracking-[0.12em] text-[#2563EB] dark:text-blue-400 font-semibold mb-1.5">
              {eyebrow}
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-slate-900 dark:text-slate-100 tracking-[-0.02em]">
              {heading}
            </h2>
            {subheading && (
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-[1.65] mt-1.5 max-w-2xl">
                {subheading}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleRefresh}
              disabled={isLoading}
              aria-label="Refresh Medium articles"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950 font-heading text-xs font-semibold text-slate-900 dark:text-slate-100 hover:border-blue-200 hover:text-[#2563EB] dark:hover:text-blue-400 disabled:opacity-60 transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
              <span>{isLoading ? "Syncing..." : "Refresh Feed"}</span>
            </button>

            <a
              href={MEDIUM_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563EB] text-white font-heading text-xs font-semibold hover:bg-[#1D4ED8] transition-colors"
            >
              <span>All Medium Stories</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Loading Skeleton State */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" aria-busy="true">
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden animate-pulse"
              >
                <div className="w-full aspect-[16/9] bg-blue-50 dark:bg-blue-950/60" />
                <div className="p-6 space-y-3">
                  <div className="h-3 w-24 rounded-full bg-blue-50 dark:bg-blue-950/60" />
                  <div className="h-5 w-4/5 rounded-full bg-blue-50 dark:bg-blue-950/60" />
                  <div className="h-4 w-full rounded-full bg-slate-50/80 dark:bg-slate-900" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State (Shown if feed failed with no posts to display) */}
        {!isLoading && error && visiblePosts.length === 0 && (
          <div className="rounded-2xl bg-slate-50/70 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-8 text-center">
            <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-[#2563EB] dark:text-blue-400 mx-auto mb-3 flex items-center justify-center">
              <AlertCircle className="w-5 h-5" />
            </div>
            <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-slate-100 mb-1.5">
              Unable to Load Medium Articles Right Now
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto mb-5">
              We couldn&apos;t reach Medium&apos;s RSS feed ({error}). You can retry syncing or read all published articles directly on Medium.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleRefresh}
                className="px-4 py-2 rounded-xl bg-[#2563EB] text-white font-heading text-xs font-semibold hover:bg-[#1D4ED8] transition-colors cursor-pointer"
              >
                Try Again
              </button>
              <a
                href={MEDIUM_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 font-heading text-xs font-semibold text-slate-900 dark:text-slate-100 hover:border-blue-200 inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Visit Medium Profile</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !error && visiblePosts.length === 0 && (
          <div className="rounded-2xl bg-slate-50/70 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-8 text-center">
            <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-slate-100 mb-1.5">
              No Medium Articles in This Section Yet
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto mb-5">
              New articles published on Medium matching this topic will appear here automatically.
            </p>
            <a
              href={MEDIUM_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563EB] text-white font-heading text-xs font-semibold hover:bg-[#1D4ED8] transition-colors"
            >
              <span>Browse Medium Profile</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        )}

        {/* Articles Grid / Editorial Split */}
        {!isLoading && visiblePosts.length > 0 && (
          <div className="space-y-6">
            {leadPost && <MediumArticleCard article={leadPost} variant="lead" />}

            {gridPosts.length > 0 && (
              <div
                className={`grid grid-cols-1 md:grid-cols-2 ${
                  variant === "featured-split" ? "gap-6" : "lg:grid-cols-3 gap-6"
                }`}
              >
                {gridPosts.map((article) => (
                  <MediumArticleCard key={article.id} article={article} />
                ))}
              </div>
            )}

            {error && (
              <p className="mt-4 text-xs font-mono text-slate-600 dark:text-slate-400 text-right">
                Showing cached stories while feed sync recovers.
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
