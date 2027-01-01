import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Globe } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/common/PageHero";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import HubResourceExplorer from "@/components/sections/HubResourceExplorer";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import {
  TECH_EXPLAINED_CATEGORIES,
  getTechExplainedResources,
} from "@/data/platformCatalog";

export const metadata: Metadata = buildPageMetadata({
  title: "Tech Explained — AI, Cloud Computing, Networking, Security & Databases",
  description:
    "Clear, jargon-free explanations of artificial intelligence, cloud computing, 5G networking, cybersecurity, databases, and emerging technologies.",
  path: "/tech-explained",
});

export default function TechExplainedPage() {
  const resources = getTechExplainedResources();

  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "Tech Explained", url: "/tech-explained" },
    ],
    siteConfig.url
  );

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Tech Explained — Design The Thought",
    description:
      "Plain-English breakdowns of complex modern technology topics: AI, cloud infrastructure, networking, cybersecurity, databases, and emerging systems.",
    url: siteConfig.getCanonicalUrl("/tech-explained"),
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
            { label: "Tech Explained" },
          ]}
          badge={
            <>
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Clarity Over Buzzwords</span>
            </>
          }
          title="Tech explained in"
          titleAccent="simple language."
          subtitle="Understand how artificial intelligence, cloud data centers, wireless networks, databases, and privacy safeguards actually work behind everyday apps."
          primaryCta={{
            label: "Read Cloud Computing Explainer",
            href: "/articles/what-is-cloud-computing",
            icon: <ArrowRight className="w-4 h-4" aria-hidden="true" />,
          }}
          secondaryCta={{
            label: "Full Article Archive",
            href: "/tech-articles",
          }}
        >
          <div className="max-w-3xl mx-auto p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left">
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-[11px] font-semibold text-[#2563EB] dark:text-blue-300 mb-2">
                Also Inside Editorial
              </span>
              <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                Startups &amp; Digital Strategy
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Explore product-market fit, micro-SaaS playbooks, startup unit economics, and funding guides.
              </p>
            </div>
            <Link
              href="/category/startups-biz"
              className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-800/70 font-heading text-xs font-semibold text-[#2563EB] dark:text-blue-300 hover:bg-blue-100/80 transition-colors"
            >
              <span>Browse Startups &amp; Biz</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </PageHero>

        {/* Interactive Explorer */}
        <section className="w-full bg-slate-50/70 dark:bg-slate-950/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
            <HubResourceExplorer
              items={resources}
              categories={TECH_EXPLAINED_CATEGORIES}
              eyebrow="Explore by Subject"
              heading="Technology Explainers & Primers"
              searchPlaceholder="Search cloud, AI, 5G, privacy, SQL, quantum..."
            />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
