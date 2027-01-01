import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Palette } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/common/PageHero";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import HubResourceExplorer from "@/components/sections/HubResourceExplorer";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import {
  DESIGN_STUDIO_CATEGORIES,
  getDesignStudioResources,
} from "@/data/platformCatalog";

export const metadata: Metadata = buildPageMetadata({
  title: "Design Studio — UI/UX Design, CSS Tools, Typography & Creative Workflows",
  description:
    "Explore UI/UX design systems, typography, color contrast and palette generators, Canva workflows, and responsive website design resources.",
  path: "/design-studio",
});

export default function DesignStudioPage() {
  const resources = getDesignStudioResources();

  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "Design Studio", url: "/design-studio" },
    ],
    siteConfig.url
  );

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Design Studio — Design The Thought",
    description:
      "UI/UX design essays, responsive CSS generators, color accessibility utilities, Canva workflows, and creative design services.",
    url: siteConfig.getCanonicalUrl("/design-studio"),
    inLanguage: "en",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: resources.slice(0, 12).map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: siteConfig.getCanonicalUrl(item.href),
        name: item.title,
      })),
    },
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 transition-colors">
      <JsonLd data={[breadcrumbsSchema, collectionSchema]} />
      <Navbar />

      <main className="flex-1 w-full">
        <PageHero
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Design Studio" },
          ]}
          badge={
            <>
              <Palette className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Visual Craft &amp; Interface Systems</span>
            </>
          }
          title="Design Studio:"
          titleAccent="clean UI, color & creative craft."
          subtitle="Practical UI/UX articles, typography and branding guides, free CSS and color generators, Canva workflow tips, and custom web design collaborations."
          primaryCta={{
            label: "Open CSS & Color Tools",
            href: "/developer-tools/frontend-css",
            icon: <ArrowRight className="w-4 h-4" aria-hidden="true" />,
          }}
          secondaryCta={{
            label: "Explore Design Services",
            href: "/services",
          }}
        >
          <div className="max-w-3xl mx-auto p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left">
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-[11px] font-semibold text-[#2563EB] dark:text-blue-300 mb-2">
                Work Together
              </span>
              <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                Need a Website, Landing Page, or Canva Kit?
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Explore clean UI layouts, portfolio websites, editable Canva brand packs, and responsive design workflows.
              </p>
            </div>
            <Link
              href="/services"
              className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-800/70 font-heading text-xs font-semibold text-[#2563EB] dark:text-blue-300 hover:bg-blue-100/80 transition-colors"
            >
              <span>View Services</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </PageHero>

        {/* Interactive Explorer */}
        <section className="w-full bg-slate-50/70 dark:bg-slate-950/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
            <HubResourceExplorer
              items={resources}
              categories={DESIGN_STUDIO_CATEGORIES}
              eyebrow="Filter by Creative Focus"
              heading="Design Guides, Interactive CSS Tools & Services"
              searchPlaceholder="Search UI, typography, color contrast, Canva, Figma..."
            />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
