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
  white: "bg-[#FFFFFF] dark:bg-[#15212C]",
  soft: "bg-[#EAF3FA] dark:bg-[#13222F]",
  pale: "bg-[#F4F9FD] dark:bg-[#0F1821]",
};

function MediumFeedFallback({
  eyebrow = "Live From Medium",
  heading,
  subheading,
  band = "white",
}: Pick<AsyncMediumFeedProps, "eyebrow" | "heading" | "subheading" | "band">) {
  return (
    <section
      className={`w-full border-t border-[#DCE8F1] dark:border-[#24384A] ${bandClasses[band]} transition-colors`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
        <div className="pb-6 mb-8 border-b border-[#DCE8F1] dark:border-[#24384A]">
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
