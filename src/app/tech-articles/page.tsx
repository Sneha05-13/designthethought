import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import NewsletterSignup from "@/components/editorial/NewsletterSignup";
import TechTopicsCatalog from "@/components/tech/TechTopicsCatalog";
import MediumFeedSection from "@/components/medium/MediumFeedSection";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import TopicClusterLinks from "@/components/seo/TopicClusterLinks";
import { buildPageMetadata } from "@/lib/seo";
import { fetchMediumArticles, filterMediumArticlesBySection } from "@/lib/mediumRss";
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

export const revalidate = 900;

export default async function TechArticlesPage() {
  const mediumFeed = await fetchMediumArticles();
  const mediumTechPosts = filterMediumArticlesBySection(mediumFeed.posts, "tech-ai");

  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "Tech Articles", url: "/tech-articles" },
    ],
    siteConfig.url
  );

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#F4F9FD] dark:bg-[#0F1821] text-[#283D50] dark:text-[#EAF2F8] transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />

      <main className="flex-1 w-full">
        {/* Publication Masthead */}
        <section className="w-full bg-[#F4F9FD] dark:bg-[#0F1821] py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-8 border-b border-[#DCE8F1] dark:border-[#24384A] text-xs font-mono uppercase tracking-[0.12em] font-semibold">
              <span className="text-[#527D9D] dark:text-[#7DAAC9]">
                Tech Articles Archive · Vol. 04
              </span>
              <span className="text-[#687A89] dark:text-[#9BB0C2]">
                {editorialArticles.length} Published Dispatches
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-8">
                <h1 className="font-heading text-4xl sm:text-5xl lg:text-[52px] font-extrabold tracking-[-0.025em] text-[#283D50] dark:text-[#EAF2F8] leading-[1.08] mb-5">
                  AI &amp; Tech, Startups &amp;
                  <br />
                  <span className="text-[#527D9D] dark:text-[#7DAAC9]">Design Thinking.</span>
                </h1>
                <p className="text-base sm:text-[17px] text-[#687A89] dark:text-[#9BB0C2] leading-[1.72] max-w-2xl mb-8">
                  Question-driven technology reporting, research-backed startup playbooks, and practical design and digital growth essays—organized across three editorial desks.
                </p>

                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href="#articles"
                    className="px-5 py-2.5 rounded-[6px] bg-[#283D50] dark:bg-[#527D9D] text-white font-heading text-xs uppercase tracking-[0.08em] font-bold hover:bg-[#527D9D] dark:hover:bg-[#7DAAC9] transition-colors"
                  >
                    Browse All {editorialArticles.length} Articles &darr;
                  </a>
                  <Link
                    href="/ai-hub"
                    className="px-5 py-2.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] font-heading text-xs uppercase tracking-[0.08em] font-bold text-[#283D50] dark:text-[#EAF2F8] hover:border-[#A9CCE5] hover:text-[#527D9D] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>Visit AI Hub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Typographic Desk Directory Card */}
              <aside className="lg:col-span-4 rounded-[8px] bg-[#EAF3FA] dark:bg-[#13222F] border border-[#DCE8F1] dark:border-[#24384A] border-t-4 border-t-[#527D9D] p-6">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-[#527D9D] dark:text-[#7DAAC9] block pb-3 mb-3 border-b border-[#DCE8F1] dark:border-[#24384A]">
                  Desks at a Glance
                </span>
                <div className="divide-y divide-[#DCE8F1] dark:divide-[#24384A]">
                  {TECH_ARTICLE_SUBCATEGORIES.map((cat, idx) => {
                    const count = getArticlesByTechSubcategory(cat.id).length;
                    return (
                      <a
                        key={cat.id}
                        href={`?category=${cat.id}#articles`}
                        className="group py-3 first:pt-0 last:pb-0 flex items-baseline justify-between gap-3"
                      >
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-[0.1em] font-semibold text-[#687A89] dark:text-[#9BB0C2] block">
                            0{idx + 1} · {cat.eyebrow}
                          </span>
                          <span className="font-heading text-base font-bold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] dark:group-hover:text-[#7DAAC9] transition-colors">
                            {cat.label}
                          </span>
                        </div>
                        <span className="font-heading text-xs font-bold text-[#527D9D] dark:text-[#7DAAC9]">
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

        {/* Recent Tech & AI Articles from Medium */}
        <MediumFeedSection
          initialPosts={mediumTechPosts}
          initialError={mediumFeed.error}
          section="tech-ai"
          eyebrow="Medium · Tech & AI"
          heading="Latest Tech, Web & Programming Stories"
          subheading="Newest engineering and emerging technology articles from Medium—covering web development, JavaScript, deployment, and AI."
          band="white"
        />

        {/* Three Categories & Complete Collection */}
        <section className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#EAF3FA] dark:bg-[#13222F]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
            <TechTopicsCatalog articles={editorialArticles} />
          </div>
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
