import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import TechTopicsCatalog from "@/components/tech/TechTopicsCatalog";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import TopicClusterLinks from "@/components/seo/TopicClusterLinks";
import { buildPageMetadata } from "@/lib/seo";
import { editorialArticles } from "@/data/editorialArticles";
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
    <div className="min-h-screen flex flex-col bg-[#F8F7F3] dark:bg-[#141412] text-[#252522] dark:text-[#F2EFE9] transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />

      <main className="flex-1">
        {/* Header */}
        <section className="pt-12 sm:pt-16 pb-12 border-b border-[#E7E3DB] dark:border-[#2B2924] bg-[#FFFFFF] dark:bg-[#1B1A17]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <p className="font-heading text-xs uppercase tracking-[0.1em] text-[#C87550] font-semibold mb-3">
                  Editorial Archive · {editorialArticles.length} Published Articles
                </p>
                <h1 className="font-heading text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-[#252522] dark:text-[#F2EFE9] leading-[1.12] mb-5">
                  AI &amp; Tech, Startups &amp; Design Insights
                </h1>
                <p className="text-base sm:text-lg text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.7] max-w-2xl mb-6">
                  Question-driven technology reporting, research-backed startup playbooks, and practical design and digital growth essays—organized into AI &amp; Tech, Startups &amp; Biz, and Design &amp; Growth inside one unified publication archive.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="#articles"
                    className="px-5 py-2.5 rounded-[4px] bg-[#252522] dark:bg-[#F2EFE9] text-[#F8F7F3] dark:text-[#141412] font-heading text-sm font-semibold hover:bg-[#C87550] dark:hover:bg-[#C87550] dark:hover:text-white transition-colors"
                  >
                    Browse All {editorialArticles.length} Articles &darr;
                  </a>
                  <Link
                    href="/ai-hub"
                    className="px-5 py-2.5 rounded-[4px] border border-[#E7E3DB] dark:border-[#2B2924] bg-[#F8F7F3] dark:bg-[#141412] font-heading text-sm font-semibold text-[#252522] dark:text-[#F2EFE9] hover:border-[#C87550] transition-colors"
                  >
                    Visit AI Hub
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <figure className="border border-[#E7E3DB] dark:border-[#2B2924] bg-[#EEEAE2] dark:bg-[#24221E] overflow-hidden">
                  <div className="relative h-60 w-full">
                    <Image
                      src="/images/editorial/web-engineering.jpg"
                      alt="Minimalist editorial workspace with laptop, wireframe notebooks, and terracotta ceramic cup"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="px-4 py-2 text-xs font-medium text-[#5E5B54] dark:text-[#B5B1A8] bg-[#F8F7F3] dark:bg-[#141412] border-t border-[#E7E3DB] dark:border-[#2B2924]">
                    Tech Articles · AI &amp; Tech · Startups &amp; Biz · Design &amp; Growth
                  </figcaption>
                </figure>
              </div>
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
      </main>

      <Footer />
    </div>
  );
}
