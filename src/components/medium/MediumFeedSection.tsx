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
  white: "bg-[#FFFFFF] dark:bg-[#15212C]",
  soft: "bg-[#EAF3FA] dark:bg-[#13222F]",
  pale: "bg-[#F4F9FD] dark:bg-[#0F1821]",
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
    <section className={`w-full border-t border-[#DCE8F1] dark:border-[#24384A] ${bandClasses[band]} transition-colors`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-6 mb-8 border-b border-[#DCE8F1] dark:border-[#24384A] gap-4">
          <div>
            <span className="inline-block font-mono text-[11px] uppercase tracking-[0.12em] text-[#527D9D] dark:text-[#7DAAC9] font-semibold mb-1.5">
              {eyebrow}
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#283D50] dark:text-[#EAF2F8] tracking-[-0.02em]">
              {heading}
            </h2>
            {subheading && (
              <p className="text-sm sm:text-base text-[#687A89] dark:text-[#9BB0C2] leading-[1.65] mt-1.5 max-w-2xl">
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
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] font-heading text-xs font-semibold text-[#283D50] dark:text-[#EAF2F8] hover:border-[#A9CCE5] hover:text-[#527D9D] dark:hover:text-[#7DAAC9] disabled:opacity-60 transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
              <span>{isLoading ? "Syncing..." : "Refresh Feed"}</span>
            </button>

            <a
              href={MEDIUM_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[6px] bg-[#283D50] dark:bg-[#527D9D] text-white font-heading text-xs font-semibold hover:bg-[#527D9D] dark:hover:bg-[#7DAAC9] transition-colors"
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
                className="rounded-[8px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] overflow-hidden animate-pulse"
              >
                <div className="w-full aspect-[16/9] bg-[#E5F1FA] dark:bg-[#172837]" />
                <div className="p-6 space-y-3">
                  <div className="h-3 w-24 rounded-[4px] bg-[#E5F1FA] dark:bg-[#172837]" />
                  <div className="h-5 w-4/5 rounded-[4px] bg-[#E5F1FA] dark:bg-[#172837]" />
                  <div className="h-4 w-full rounded-[4px] bg-[#EAF3FA] dark:bg-[#13222F]" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State (Shown if feed failed with no posts to display) */}
        {!isLoading && error && visiblePosts.length === 0 && (
          <div className="rounded-[8px] bg-[#F4F9FD] dark:bg-[#0F1821] border border-[#DCE8F1] dark:border-[#24384A] p-8 text-center">
            <div className="w-10 h-10 rounded-[6px] bg-[#E5F1FA] dark:bg-[#172837] text-[#527D9D] dark:text-[#7DAAC9] mx-auto mb-3 flex items-center justify-center">
              <AlertCircle className="w-5 h-5" />
            </div>
            <h3 className="font-heading text-lg font-bold text-[#283D50] dark:text-[#EAF2F8] mb-1.5">
              Unable to Load Medium Articles Right Now
            </h3>
            <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] max-w-md mx-auto mb-5">
              We couldn&apos;t reach Medium&apos;s RSS feed ({error}). You can retry syncing or read all published articles directly on Medium.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleRefresh}
                className="px-4 py-2 rounded-[6px] bg-[#283D50] dark:bg-[#527D9D] text-white font-heading text-xs font-semibold hover:bg-[#527D9D] transition-colors cursor-pointer"
              >
                Try Again
              </button>
              <a
                href={MEDIUM_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] font-heading text-xs font-semibold text-[#283D50] dark:text-[#EAF2F8] hover:border-[#A9CCE5] inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Visit Medium Profile</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !error && visiblePosts.length === 0 && (
          <div className="rounded-[8px] bg-[#F4F9FD] dark:bg-[#0F1821] border border-[#DCE8F1] dark:border-[#24384A] p-8 text-center">
            <h3 className="font-heading text-lg font-bold text-[#283D50] dark:text-[#EAF2F8] mb-1.5">
              No Medium Articles in This Section Yet
            </h3>
            <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] max-w-md mx-auto mb-5">
              New articles published on Medium matching this topic will appear here automatically.
            </p>
            <a
              href={MEDIUM_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[6px] bg-[#283D50] dark:bg-[#527D9D] text-white font-heading text-xs font-semibold hover:bg-[#527D9D] transition-colors"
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
              <p className="mt-4 text-xs font-mono text-[#687A89] dark:text-[#9BB0C2] text-right">
                Showing cached stories while feed sync recovers.
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
