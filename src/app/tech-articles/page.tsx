import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import NewsletterSignup from "@/components/editorial/NewsletterSignup";
import TechTopicsCatalog from "@/components/tech/TechTopicsCatalog";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import TopicClusterLinks from "@/components/seo/TopicClusterLinks";
import { buildPageMetadata } from "@/lib/seo";
import {
  editorialArticles,
  TECH_ARTICLE_SUBCATEGORIES,
  getArticlesByTechSubcategory,
} from "@/data/editorialArticles";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = buildPageMetadata({
  title: "Tech Articles — AI & Tech, Startups & Biz, Design & Growth",
  description:
    "Explore the complete Design The Thought editorial collection across AI & Tech, Startups & Biz, and Design & Growth—covering artificial intelligence, technology questions, startup strategy, branding, and digital growth.",
  path: "/tech-articles",
});

export default function TechArticlesPage() {
  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "Tech Articles", url: "/tech-articles" },
    ],
    siteConfig.url
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F3] dark:bg-[#141412] text-[#252522] dark:text-[#F8F7F3] transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />

      <main className="flex-1">
        {/* Broadsheet Typographic Masthead Hero */}
        <section className="bg-[#FFFFFF] dark:bg-[#1B1B18] border-b border-[#E7E3DB] dark:border-[#2C2B26]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-14">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-8 border-b border-[#E7E3DB] dark:border-[#2C2B26] text-xs font-heading uppercase tracking-[0.12em] font-bold">
              <span className="text-[#C87550]">The Publication Archive · Vol. 04</span>
              <span className="text-[#85866A]">
                {editorialArticles.length} Published Dispatches
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-8">
                <h1 className="font-heading text-[44px] sm:text-[52px] lg:text-[56px] font-extrabold tracking-[-0.03em] text-[#252522] dark:text-[#F8F7F3] leading-[1.06] mb-5">
                  AI &amp; Tech, Startups &amp;
                  <br />
                  <span className="text-[#C87550]">Design Thinking.</span>
                </h1>
                <p className="text-base sm:text-[17px] text-[#77746D] dark:text-[#A6A39B] leading-[1.72] max-w-2xl mb-8">
                  Question-driven technology reporting, research-backed startup playbooks, and practical design and digital growth essays—organized across three editorial desks.
                </p>

                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href="#articles"
                    className="px-6 py-3 bg-[#252522] dark:bg-[#F8F7F3] text-[#F8F7F3] dark:text-[#252522] font-heading text-xs uppercase tracking-[0.1em] font-bold hover:bg-[#C87550] dark:hover:bg-[#C87550] dark:hover:text-white transition-colors"
                  >
                    Browse All {editorialArticles.length} Articles &darr;
                  </a>
                  <Link
                    href="/ai-hub"
                    className="px-6 py-3 border border-[#E7E3DB] dark:border-[#2C2B26] bg-[#F8F7F3] dark:bg-[#141412] font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#252522] dark:text-[#F8F7F3] hover:border-[#C87550] hover:text-[#C87550] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>Visit AI Hub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Typographic Desk Directory Summary */}
              <aside className="lg:col-span-4 border-l-2 border-[#C87550] bg-[#F8F7F3] dark:bg-[#141412] border-t border-r border-b border-[#E7E3DB] dark:border-[#2C2B26] p-6">
                <span className="font-heading text-xs uppercase tracking-[0.12em] font-bold text-[#252522] dark:text-[#F8F7F3] block pb-3 mb-3 border-b border-[#E7E3DB] dark:border-[#2C2B26]">
                  Desks at a Glance
                </span>
                <div className="divide-y divide-[#E7E3DB] dark:divide-[#2C2B26]">
                  {TECH_ARTICLE_SUBCATEGORIES.map((cat, idx) => {
                    const count = getArticlesByTechSubcategory(cat.id).length;
                    return (
                      <a
                        key={cat.id}
                        href={`?category=${cat.id}#articles`}
                        className="group py-3 first:pt-0 last:pb-0 flex items-baseline justify-between gap-3"
                      >
                        <div>
                          <span className="font-heading text-[11px] uppercase tracking-[0.1em] font-bold text-[#85866A] block">
                            0{idx + 1} · {cat.eyebrow}
                          </span>
                          <span className="font-heading text-base font-bold text-[#252522] dark:text-[#F8F7F3] group-hover:text-[#C87550] transition-colors">
                            {cat.label}
                          </span>
                        </div>
                        <span className="font-heading text-xs font-bold text-[#C87550]">
                          {count} &rarr;
                        </span>
                      </a>
                    );
                  })}
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Three Categories & Complete 40-Article Collection */}
        <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <TechTopicsCatalog articles={editorialArticles} />
        </section>

        <TopicClusterLinks
          currentPath="/tech-articles"
          clusterIds={["ai-impact-tech", "ai-fundamentals"]}
          heading="Connected Reading Across AI Hub &amp; Tech Articles"
        />

        <NewsletterSignup />
      </main>

      <Footer />
    </div>
  );
}
