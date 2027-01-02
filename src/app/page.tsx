import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HomeHero from "@/components/home/HomeHero";
import ExplorePlatformSection from "@/components/home/ExplorePlatformSection";
import PopularToolsSection from "@/components/home/PopularToolsSection";
import LearningPathsSection from "@/components/home/LearningPathsSection";
import FeaturedProductsSection from "@/components/home/FeaturedProductsSection";
import LatestGuidesSection from "@/components/home/LatestGuidesSection";
import BuildJourneySection from "@/components/home/BuildJourneySection";
import FinalCtaSection from "@/components/home/FinalCtaSection";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = buildPageMetadata({
  title: `${siteConfig.name} — ${siteConfig.tagline}`,
  description: siteConfig.description,
  path: "/",
  absoluteTitle: true,
});

export const revalidate = 900;

export default function HomePage() {
  const breadcrumbsSchema = buildBreadcrumbSchema(
    [{ name: "Home", url: "/" }],
    siteConfig.url
  );

  const platformSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: siteConfig.url,
    inLanguage: "en",
    isPartOf: {
      "@id": `${siteConfig.url}/#website`,
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: [
        { "@type": "ListItem", position: 1, url: siteConfig.getCanonicalUrl("/developer-tools"), name: "Developer Tools" },
        { "@type": "ListItem", position: 2, url: siteConfig.getCanonicalUrl("/build-and-code"), name: "Learn & Build" },
        { "@type": "ListItem", position: 3, url: siteConfig.getCanonicalUrl("/ai-hub"), name: "AI & Design Resources" },
        { "@type": "ListItem", position: 4, url: siteConfig.getCanonicalUrl("/tech-articles"), name: "Editorial Guides" },
        { "@type": "ListItem", position: 5, url: siteConfig.getCanonicalUrl("/my-journey"), name: "Build Journey" },
        { "@type": "ListItem", position: 6, url: siteConfig.getCanonicalUrl("/about"), name: "About Design The Thought" },
      ],
    },
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-white dark:bg-slate-950 text-[#172033] dark:text-slate-50 transition-colors">
      <JsonLd data={[breadcrumbsSchema, platformSchema]} />

      <Navbar />

      <main className="flex-1 w-full">
        {/* SECTION 1 — HERO */}
        <HomeHero />

        {/* SECTION 2 — EXPLORE THE PLATFORM */}
        <ExplorePlatformSection />

        {/* SECTION 3 — POPULAR TOOLS */}
        <PopularToolsSection />

        {/* SECTION 4 — LEARNING PATHS */}
        <LearningPathsSection />

        {/* SECTION 5 — FEATURED PRODUCTS */}
        <FeaturedProductsSection />

        {/* SECTION 6 — LATEST GUIDES */}
        <LatestGuidesSection />

        {/* SECTION 7 — ABOUT / BUILD JOURNEY */}
        <BuildJourneySection />

        {/* SECTION 8 — FINAL CTA */}
        <FinalCtaSection />
      </main>

      {/* SECTION 9 — FOOTER */}
      <Footer />
    </div>
  );
}
