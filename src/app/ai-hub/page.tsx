import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import AIHubSubnav from "@/components/ai-hub/AIHubSubnav";
import AIHubWorkbench from "@/components/ai-hub/AIHubWorkbench";
import AIToolCard from "@/components/ai-hub/AIToolCard";
import Footer from "@/components/layout/Footer";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import TopicClusterLinks from "@/components/seo/TopicClusterLinks";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import { aiTools } from "@/data/aiTools";
import { aiBasics } from "@/data/aiBasics";
import { guides } from "@/data/guides";
import { aiExperiences } from "@/data/aiExperiences";

export const metadata: Metadata = buildPageMetadata({
  title: "AI Hub — Tools, Explanations, Applications & Experiments",
  description:
    "Explore practical AI tools, beginner-friendly AI concepts, generative AI applications, real experiments, and emerging technologies.",
  path: "/ai-hub",
});

export default function AIHubPage() {
  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "AI Hub", url: "/ai-hub" },
    ],
    siteConfig.url
  );

  const featuredTools = aiTools.filter((t) => t.featured);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F3] dark:bg-[#141412] text-[#252522] dark:text-[#F8F7F3] transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />
      <AIHubSubnav />

      <main className="flex-1">
        {/* 1. TEXT-FIRST STUDIO HEADER (#FFFFFF) */}
        <section className="pt-12 sm:pt-16 pb-14 bg-[#FFFFFF] dark:bg-[#1B1B18] border-b border-[#E7E3DB] dark:border-[#2C2B26]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-3 mb-5">
                  <span className="w-7 h-[2px] bg-[#C87550]" />
                  <span className="font-heading text-xs uppercase tracking-[0.14em] text-[#C87550] font-bold">
                    AI Discovery &amp; Knowledge Desk
                  </span>
                </div>
                <h1 className="font-heading text-[44px] sm:text-[52px] lg:text-[56px] font-extrabold tracking-[-0.03em] text-[#252522] dark:text-[#F8F7F3] leading-[1.06] mb-5">
                  Understand AI Clearly.
                  <br />
                  <span className="text-[#C87550]">Use It With Judgment.</span>
                </h1>
                <p className="text-base sm:text-[17px] text-[#77746D] dark:text-[#A6A39B] leading-[1.72] max-w-2xl mb-8">
                  Curated tool benchmarks, plain-English explanations of generative models, practical workflow playbooks, and real case logs—presented without hype.
                </p>

                <div className="flex flex-wrap gap-3.5">
                  <Link
                    href="/ai-hub/tools"
                    className="px-6 py-3.5 bg-[#252522] dark:bg-[#F8F7F3] text-[#F8F7F3] dark:text-[#252522] font-heading text-xs uppercase tracking-[0.1em] font-bold hover:bg-[#C87550] dark:hover:bg-[#C87550] dark:hover:text-white transition-colors inline-flex items-center gap-2"
                  >
                    <span>Browse All {aiTools.length} AI Tools</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/ai-hub/basics"
                    className="px-6 py-3.5 border border-[#E7E3DB] dark:border-[#2C2B26] bg-[#F8F7F3] dark:bg-[#141412] font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#252522] dark:text-[#F8F7F3] hover:border-[#C87550] hover:text-[#C87550] transition-colors"
                  >
                    Read AI Explained
                  </Link>
                </div>
              </div>

              {/* Right Typographic Section Counter Rail */}
              <aside className="lg:col-span-4 border-l-2 border-[#C87550] bg-[#F8F7F3] dark:bg-[#141412] border-t border-r border-b border-[#E7E3DB] dark:border-[#2C2B26] p-6">
                <span className="font-heading text-xs uppercase tracking-[0.12em] font-bold text-[#85866A] block pb-3 mb-3 border-b border-[#E7E3DB] dark:border-[#2C2B26]">
                  Hub Overview
                </span>
                <div className="grid grid-cols-2 gap-5">
                  <Link href="/ai-hub/tools" className="group">
                    <span className="font-heading text-2xl font-extrabold text-[#252522] dark:text-[#F8F7F3] group-hover:text-[#C87550] block">
                      0{aiTools.length}
                    </span>
                    <span className="text-xs font-heading font-semibold text-[#77746D]">
                      Tools Reviewed
                    </span>
                  </Link>
                  <Link href="/ai-hub/basics" className="group">
                    <span className="font-heading text-2xl font-extrabold text-[#252522] dark:text-[#F8F7F3] group-hover:text-[#C87550] block">
                      0{aiBasics.length}
                    </span>
                    <span className="text-xs font-heading font-semibold text-[#77746D]">
                      AI Primers
                    </span>
                  </Link>
                  <Link href="/ai-hub/guides" className="group">
                    <span className="font-heading text-2xl font-extrabold text-[#252522] dark:text-[#F8F7F3] group-hover:text-[#C87550] block">
                      0{guides.length}
                    </span>
                    <span className="text-xs font-heading font-semibold text-[#77746D]">
                      Workflow Guides
                    </span>
                  </Link>
                  <Link href="/ai-hub/experiences" className="group">
                    <span className="font-heading text-2xl font-extrabold text-[#252522] dark:text-[#F8F7F3] group-hover:text-[#C87550] block">
                      0{aiExperiences.length}
                    </span>
                    <span className="text-xs font-heading font-semibold text-[#77746D]">
                      Experiments
                    </span>
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* 2. INTERACTIVE STACK FINDER (#F8F7F3) */}
        <section className="py-14 bg-[#F8F7F3] dark:bg-[#141412] border-b border-[#E7E3DB] dark:border-[#2C2B26]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AIHubWorkbench />
          </div>
        </section>

        {/* 3. FEATURED TOOLS SECTION (#FFFFFF) */}
        <section className="py-16 bg-[#FFFFFF] dark:bg-[#1B1B18] border-b border-[#E7E3DB] dark:border-[#2C2B26]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-4 mb-8 border-b-2 border-[#252522] dark:border-[#3A3934]">
              <div>
                <span className="font-heading text-xs uppercase tracking-[0.12em] font-bold text-[#C87550] block mb-1">
                  Editors&apos; Picks
                </span>
                <h2 className="font-heading text-[28px] sm:text-[34px] font-extrabold text-[#252522] dark:text-[#F8F7F3]">
                  Featured AI Tools ({featuredTools.length})
                </h2>
              </div>
              <Link
                href="/ai-hub/tools"
                className="font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#252522] dark:text-[#F8F7F3] hover:text-[#C87550] mt-3 sm:mt-0 inline-flex items-center gap-1 transition-colors"
              >
                <span>Search &amp; Filter All {aiTools.length} Tools</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredTools.map((tool) => (
                <AIToolCard key={tool.slug} {...tool} />
              ))}
            </div>
          </div>
        </section>

        {/* 4. AI EXPLAINED & REAL EXPERIMENTS INDEX (#F8F7F3) */}
        <section className="py-16 bg-[#F8F7F3] dark:bg-[#141412]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* AI Explained Numbered List */}
            <div className="lg:col-span-6">
              <div className="flex items-end justify-between pb-3 mb-2 border-b-2 border-[#252522] dark:border-[#3A3934]">
                <h2 className="font-heading text-[26px] sm:text-[30px] font-extrabold text-[#252522] dark:text-[#F8F7F3]">
                  AI Explained ({aiBasics.length})
                </h2>
                <Link href="/ai-hub/basics" className="font-heading text-xs font-bold text-[#C87550] hover:underline">
                  All topics &rarr;
                </Link>
              </div>
              <div className="divide-y divide-[#E7E3DB] dark:divide-[#2C2B26]">
                {aiBasics.slice(0, 5).map((b, idx) => (
                  <Link
                    key={b.slug}
                    href={`/ai-hub/basics/${b.slug}`}
                    className="group py-4 flex items-start justify-between gap-4"
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="font-heading text-sm font-bold text-[#C87550] pt-0.5 shrink-0">
                        0{idx + 1}
                      </span>
                      <div>
                        <h3 className="font-heading text-[19px] font-bold text-[#252522] dark:text-[#F8F7F3] group-hover:text-[#C87550] group-hover:underline underline-offset-4 transition-colors">
                          {b.title}
                        </h3>
                        <p className="text-sm text-[#77746D] dark:text-[#A6A39B] line-clamp-1 mt-1">
                          {b.description}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-heading font-semibold text-[#85866A] shrink-0 pt-1">
                      {b.readTime}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Guides & Real Experiments */}
            <div className="lg:col-span-6">
              <div className="flex items-end justify-between pb-3 mb-2 border-b-2 border-[#252522] dark:border-[#3A3934]">
                <h2 className="font-heading text-[26px] sm:text-[30px] font-extrabold text-[#252522] dark:text-[#F8F7F3]">
                  Guides &amp; Experiments
                </h2>
                <Link href="/ai-hub/experiences" className="font-heading text-xs font-bold text-[#C87550] hover:underline">
                  All logs &rarr;
                </Link>
              </div>
              <div className="divide-y divide-[#E7E3DB] dark:divide-[#2C2B26]">
                {guides.slice(0, 2).map((g) => (
                  <Link
                    key={g.slug}
                    href={`/ai-hub/guides/${g.slug}`}
                    className="group py-4 block"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-heading text-[11px] uppercase tracking-[0.1em] font-bold text-[#C87550]">
                        Workflow Guide · {g.category}
                      </span>
                      <span className="text-xs text-[#77746D]">{g.readTime}</span>
                    </div>
                    <h3 className="font-heading text-[19px] font-bold text-[#252522] dark:text-[#F8F7F3] group-hover:text-[#C87550] group-hover:underline underline-offset-4 transition-colors">
                      {g.title}
                    </h3>
                  </Link>
                ))}
                {aiExperiences.slice(0, 3).map((e) => (
                  <Link
                    key={e.slug}
                    href={`/ai-hub/experiences/${e.slug}`}
                    className="group py-4 block"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-heading text-[11px] uppercase tracking-[0.1em] font-bold text-[#85866A]">
                        Experiment Log · {e.date}
                      </span>
                      <span className="text-xs text-[#77746D]">{e.readTime}</span>
                    </div>
                    <h3 className="font-heading text-[19px] font-bold text-[#252522] dark:text-[#F8F7F3] group-hover:text-[#C87550] group-hover:underline underline-offset-4 transition-colors">
                      {e.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <TopicClusterLinks
          currentPath="/ai-hub"
          clusterIds={["ai-fundamentals", "advanced-ai", "ai-tools", "ai-impact-tech"]}
          heading="Topic Clusters: AI Hub &amp; Tech Articles"
        />
      </main>

      <Footer />
    </div>
  );
}
