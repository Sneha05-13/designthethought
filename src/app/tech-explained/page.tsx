import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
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
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#F4F9FD] dark:bg-[#0F1821] text-[#283D50] dark:text-[#EAF2F8] transition-colors">
      <JsonLd data={[breadcrumbsSchema, collectionSchema]} />
      <Navbar />

      <main className="flex-1 w-full">
        {/* Hero */}
        <section className="w-full bg-[#F4F9FD] dark:bg-[#0F1821] py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <nav
              className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-[#687A89] dark:text-[#9BB0C2] mb-5"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="hover:text-[#527D9D] transition-colors">
                Home
              </Link>
              <span className="text-[#A9CCE5]">/</span>
              <span className="text-[#283D50] dark:text-[#EAF2F8] font-bold">
                Tech Explained
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-8">
                <span className="inline-block font-mono text-[11px] uppercase tracking-[0.14em] font-semibold text-[#527D9D] dark:text-[#7DAAC9] mb-3.5">
                  Clarity Over Buzzwords
                </span>
                <h1 className="font-heading text-4xl sm:text-5xl lg:text-[52px] font-extrabold tracking-[-0.025em] text-[#283D50] dark:text-[#EAF2F8] leading-[1.08] mb-5">
                  Tech Explained
                  <span className="block text-[#527D9D] dark:text-[#7DAAC9]">
                    in Simple Language.
                  </span>
                </h1>
                <p className="text-base sm:text-[17px] text-[#687A89] dark:text-[#9BB0C2] leading-[1.72] max-w-2xl mb-7">
                  Understand how artificial intelligence, cloud data centers, wireless networks,
                  databases, and privacy safeguards actually work behind everyday apps.
                </p>

                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/articles/what-is-cloud-computing"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[6px] bg-[#283D50] dark:bg-[#527D9D] text-white font-heading text-xs uppercase tracking-[0.08em] font-bold hover:bg-[#527D9D] dark:hover:bg-[#7DAAC9] transition-colors"
                  >
                    <span>Read Cloud Computing Explainer</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/tech-articles"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-[#283D50] dark:text-[#EAF2F8] font-heading text-xs uppercase tracking-[0.08em] font-bold hover:border-[#A9CCE5] hover:text-[#527D9D] transition-colors"
                  >
                    <span>Full Article Archive</span>
                  </Link>
                </div>
              </div>

              <aside className="lg:col-span-4 rounded-[8px] bg-[#E5F1FA] dark:bg-[#172837] border border-[#DCE8F1] dark:border-[#24384A] p-6 space-y-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-[#527D9D] dark:text-[#7DAAC9] block">
                  Also Inside Editorial
                </span>
                <h2 className="font-heading text-lg font-bold text-[#283D50] dark:text-[#EAF2F8]">
                  Startups &amp; Digital Strategy
                </h2>
                <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] leading-relaxed">
                  Explore product-market fit, micro-SaaS playbooks, startup unit economics, and funding guides inside our complete editorial desks.
                </p>
                <Link
                  href="/category/startups-biz"
                  className="inline-flex items-center gap-1.5 font-heading text-xs font-bold uppercase tracking-[0.08em] text-[#527D9D] dark:text-[#7DAAC9] hover:underline"
                >
                  <span>Browse Startups &amp; Biz</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </aside>
            </div>
          </div>
        </section>

        {/* Interactive Explorer */}
        <section className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#EAF3FA] dark:bg-[#13222F]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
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
