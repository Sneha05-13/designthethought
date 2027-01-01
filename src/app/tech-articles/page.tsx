import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/common/PageHero";
import TechTopicsCatalog from "@/components/tech/TechTopicsCatalog";
import AsyncMediumFeed from "@/components/medium/AsyncMediumFeed";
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

export const revalidate = 900;

export default function TechArticlesPage() {
  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "Tech Articles", url: "/tech-articles" },
    ],
    siteConfig.url
  );

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />

      <main className="flex-1 w-full">
        <PageHero
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Tech Articles" },
          ]}
          badge={
            <>
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Resource Library · {editorialArticles.length} Published Dispatches</span>
            </>
          }
          title="AI &amp; Tech, Startups &"
          titleAccent="Design Thinking."
          subtitle="Question-driven technology reporting, research-backed startup playbooks, and practical design and digital growth essays—organized across three editorial desks."
          primaryCta={{
            label: `Browse All ${editorialArticles.length} Articles`,
            href: "#articles",
            icon: <ArrowRight className="w-4 h-4" aria-hidden="true" />,
          }}
          secondaryCta={{
            label: "Visit AI Hub",
            href: "/ai-hub",
          }}
        >
          {/* Three Editorial Desks Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto text-left">
            {TECH_ARTICLE_SUBCATEGORIES.map((cat, idx) => {
              const count = getArticlesByTechSubcategory(cat.id).length;
              return (
                <Link
                  key={cat.id}
                  href={`/category/${cat.id}`}
                  className="group p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 dtt-card flex items-center justify-between gap-3"
                >
                  <div>
                    <span className="text-[11px] font-semibold text-[#2563EB] dark:text-blue-400 block mb-0.5">
                      0{idx + 1} · {cat.eyebrow}
                    </span>
                    <span className="font-heading text-base font-bold text-slate-900 dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-blue-400 transition-colors">
                      {cat.label}
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-xs font-semibold text-[#2563EB] dark:text-blue-300 shrink-0">
                    {count}
                  </span>
                </Link>
              );
            })}
          </div>
        </PageHero>

        {/* Three Categories & Complete Collection */}
        <section className="w-full bg-slate-50/70 dark:bg-slate-950/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
            <TechTopicsCatalog articles={editorialArticles} />
          </div>
        </section>

        {/* Recent Tech & AI Articles from Medium (Secondary to Original Editorial Collection) */}
        <AsyncMediumFeed
          section="tech-ai"
          eyebrow="Also on Medium · Tech & AI"
          heading="Latest Tech, Web & Programming Stories"
          subheading="Additional engineering and emerging technology notes synced from Medium—covering web development, JavaScript, deployment, and AI."
          band="white"
        />

        <TopicClusterLinks
          currentPath="/tech-articles"
          clusterIds={["ai-impact-tech", "ai-fundamentals"]}
          heading="Connected Reading Across AI Hub & Tech Articles"
        />
      </main>

      <Footer />
    </div>
  );
}
