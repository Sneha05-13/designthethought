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
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#EAECF5] dark:bg-[#090C12] text-[#172033] dark:text-[#F5F6FA] transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />

      <main className="flex-1 w-full px-3 sm:px-6 lg:px-8 pt-4 pb-8 space-y-8">
        {/* Creative Technology Publication Masthead */}
        <section
          className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[34px] border border-[#BDC7D8] dark:border-[#242C40] bg-[#D4DBE6] dark:bg-[#111622] px-6 sm:px-10 lg:px-12 py-10 sm:py-14 shadow-[0_20px_60px_-24px_rgba(22,30,52,0.16)]"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 60% 55% at 80% 25%, rgba(43,78,255,0.09), transparent 70%)",
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-8 border-b border-[#B7C1D4] dark:border-[#273046] text-xs font-heading uppercase tracking-[0.12em] font-bold">
            <span className="inline-flex items-center gap-2 text-[#2B4EFF] dark:text-[#5D7BFF]">
              <span className="w-2 h-2 rounded-full bg-[#2B4EFF]" />
              <span>Tech Articles Archive · Vol. 04</span>
            </span>
            <span className="text-[#4C566E] dark:text-[#9BA6BE]">
              {editorialArticles.length} Published Dispatches
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-8">
              <h1 className="font-heading text-[40px] sm:text-[52px] lg:text-[56px] font-extrabold tracking-[-0.03em] text-[#172033] dark:text-[#F5F6FA] leading-[1.06] mb-5">
                AI &amp; Tech, Startups &amp;
                <br />
                <span className="text-[#2B4EFF] dark:text-[#5D7BFF]">Design Thinking.</span>
              </h1>
              <p className="text-base sm:text-[17px] text-[#3F4A61] dark:text-[#A9B3C9] leading-[1.72] max-w-2xl mb-8">
                Question-driven technology reporting, research-backed startup playbooks, and practical design and digital growth essays—organized across three editorial desks.
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="#articles"
                  className="px-6 py-3 rounded-full bg-[#FFFFFF] dark:bg-[#2B4EFF] text-[#172033] dark:text-white font-heading text-xs uppercase tracking-[0.1em] font-bold hover:bg-[#172033] hover:text-white dark:hover:bg-[#5D7BFF] transition-colors shadow-xs"
                >
                  Browse All {editorialArticles.length} Articles &darr;
                </a>
                <Link
                  href="/ai-hub"
                  className="px-6 py-3 rounded-full border border-[#B0BCCF] dark:border-[#2C374F] bg-white/30 dark:bg-[#192133] font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#172033] dark:text-[#F5F6FA] hover:border-[#2B4EFF] hover:bg-white transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Visit AI Hub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Typographic Desk Directory Card */}
            <aside className="lg:col-span-4 rounded-[24px] bg-[#FFFFFF]/80 dark:bg-[#151C2B]/90 border border-white/85 dark:border-[#263047] border-t-4 border-t-[#2B4EFF] p-6 shadow-xs">
              <span className="font-heading text-xs uppercase tracking-[0.12em] font-bold text-[#172033] dark:text-[#F5F6FA] block pb-3 mb-3 border-b border-[#DCE2EE] dark:border-[#263047]">
                Desks at a Glance
              </span>
              <div className="divide-y divide-[#DCE2EE] dark:divide-[#263047]">
                {TECH_ARTICLE_SUBCATEGORIES.map((cat, idx) => {
                  const count = getArticlesByTechSubcategory(cat.id).length;
                  return (
                    <a
                      key={cat.id}
                      href={`?category=${cat.id}#articles`}
                      className="group py-3 first:pt-0 last:pb-0 flex items-baseline justify-between gap-3"
                    >
                      <div>
                        <span className="font-heading text-[11px] uppercase tracking-[0.1em] font-bold text-[#535E75] dark:text-[#9BA6BE] block">
                          0{idx + 1} · {cat.eyebrow}
                        </span>
                        <span className="font-heading text-base font-bold text-[#172033] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] transition-colors">
                          {cat.label}
                        </span>
                      </div>
                      <span className="font-heading text-xs font-bold text-[#2B4EFF] dark:text-[#5D7BFF]">
                        {count} &rarr;
                      </span>
                    </a>
                  );
                })}
              </div>
            </aside>
          </div>
        </section>

        {/* Three Categories & Complete 40-Article Collection */}
        <section className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#F5F7FB] dark:bg-[#131826] p-6 sm:p-10 lg:p-12 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)]">
          <TechTopicsCatalog articles={editorialArticles} />
        </section>

        <TopicClusterLinks
          currentPath="/tech-articles"
          clusterIds={["ai-impact-tech", "ai-fundamentals"]}
          heading="Connected Reading Across AI Hub & Tech Articles"
        />

        <NewsletterSignup />
      </main>

      <Footer />
    </div>
  );
}
