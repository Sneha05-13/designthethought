import React, { Suspense } from "react";
import MediumFeedSection from "@/components/medium/MediumFeedSection";
import {
  fetchMediumArticles,
  filterMediumArticlesBySection,
  filterMediumArticlesByTechCategory,
  type WebsiteSectionId,
} from "@/lib/mediumRss";

interface AsyncMediumFeedProps {
  section: WebsiteSectionId | "all";
  techCategory?: "ai-tech" | "startups-biz" | "design-growth";
  eyebrow?: string;
  heading: string;
  subheading?: string;
  limit?: number;
  variant?: "default" | "featured-split";
  band?: "white" | "soft" | "pale";
}

const bandClasses: Record<NonNullable<AsyncMediumFeedProps["band"]>, string> = {
  white: "bg-white dark:bg-slate-900",
  soft: "bg-slate-50/80 dark:bg-slate-900",
  pale: "bg-slate-50/70 dark:bg-slate-950",
};

function MediumFeedFallback({
  eyebrow = "Live From Medium",
  heading,
  subheading,
  band = "white",
}: Pick<AsyncMediumFeedProps, "eyebrow" | "heading" | "subheading" | "band">) {
  return (
    <section
      className={`w-full border-t border-slate-200 dark:border-slate-800 ${bandClasses[band]} transition-colors`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
        <div className="pb-6 mb-8 border-b border-slate-200 dark:border-slate-800">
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
      </div>
    </section>
  );
}

async function MediumFeedInner({
  section,
  techCategory,
  eyebrow,
  heading,
  subheading,
  limit,
  variant,
  band,
}: AsyncMediumFeedProps) {
  const mediumFeed = await fetchMediumArticles();
  const initialPosts = techCategory
    ? filterMediumArticlesByTechCategory(mediumFeed.posts, techCategory)
    : filterMediumArticlesBySection(mediumFeed.posts, section);

  return (
    <MediumFeedSection
      initialPosts={initialPosts}
      initialError={mediumFeed.error}
      section={section}
      eyebrow={eyebrow}
      heading={heading}
      subheading={subheading}
      limit={limit}
      variant={variant}
      band={band}
    />
  );
}

/**
 * Streams Medium RSS stories inside a Suspense boundary so external feed
 * latency never blocks primary editorial content.
 */
export default function AsyncMediumFeed(props: AsyncMediumFeedProps) {
  return (
    <Suspense
      fallback={
        <MediumFeedFallback
          eyebrow={props.eyebrow}
          heading={props.heading}
          subheading={props.subheading}
          band={props.band}
        />
      }
    >
      <MediumFeedInner {...props} />
    </Suspense>
  );
}
