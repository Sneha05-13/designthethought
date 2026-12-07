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
    "Explore Artificial Intelligence, Generative AI, Large Language Models, ChatGPT, AI Agents, Machine Learning, practical AI tools, and real experiences.",
  path: "/ai-hub",
});

const AI_TOPICS = [
  { label: "Artificial Intelligence", href: "/ai-hub/basics/what-is-artificial-intelligence" },
  { label: "Generative AI", href: "/ai-hub/basics/what-is-generative-ai" },
  { label: "Large Language Models", href: "/ai-hub/basics/what-are-large-language-models" },
  { label: "ChatGPT", href: "/ai-hub/tools/chatgpt" },
  { label: "AI Agents", href: "/ai-hub/basics/what-are-ai-agents" },
  { label: "Machine Learning", href: "/learn/machine-learning" },
  { label: "AI Tools", href: "/ai-hub/tools" },
  { label: "Practical AI Guides", href: "/ai-hub/guides" },
  { label: "AI Applications & Experiences", href: "/ai-hub/experiences" },
];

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
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#EAECF5] dark:bg-[#090C12] text-[#172033] dark:text-[#F5F6FA] transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />
      <AIHubSubnav />

      <main className="flex-1 w-full px-3 sm:px-6 lg:px-8 pt-4 pb-8 space-y-8">
        {/* 1. CREATIVE TECH STUDIO HERO */}
        <section
          className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[34px] border border-[#BDC7D8] dark:border-[#242C40] bg-[#D4DBE6] dark:bg-[#111622] px-6 sm:px-10 lg:px-12 py-10 sm:py-14 shadow-[0_20px_60px_-24px_rgba(22,30,52,0.16)]"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 60% 55% at 75% 25%, rgba(43,78,255,0.09), transparent 70%)",
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-8 editorial-enter">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/55 dark:bg-[#192133] border border-white/80 dark:border-[#2E3952] mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2B4EFF]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-[#2B4EFF] dark:text-[#5D7BFF]">
                  AI Discovery &amp; Knowledge Space
                </span>
              </div>

              <h1 className="font-heading text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-[-0.03em] text-[#172033] dark:text-[#F5F6FA] leading-[1.06] mb-5">
                Understand AI Clearly.
                <br />
                <span className="text-[#2B4EFF] dark:text-[#5D7BFF]">Apply It Thoughtfully.</span>
              </h1>

              <p className="text-base sm:text-[17px] text-[#3F4A61] dark:text-[#A9B3C9] leading-[1.72] max-w-2xl mb-8">
                Curated evaluations of ChatGPT, Claude, Gemini, Perplexity, and Cursor alongside clear primers on Generative AI, LLMs, Machine Learning, and autonomous AI Agents.
              </p>

              <div className="flex flex-wrap gap-3 mb-8">
                <Link
                  href="/ai-hub/tools"
                  className="px-6 py-3 rounded-full bg-[#FFFFFF] dark:bg-[#2B4EFF] text-[#172033] dark:text-white font-heading text-xs uppercase tracking-[0.1em] font-bold hover:bg-[#172033] hover:text-white dark:hover:bg-[#5D7BFF] transition-colors inline-flex items-center gap-2 shadow-xs"
                >
                  <span>Browse All {aiTools.length} AI Tools</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/ai-hub/basics"
                  className="px-6 py-3 rounded-full border border-[#B0BCCF] dark:border-[#2C374F] bg-white/30 dark:bg-[#192133] font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#172033] dark:text-[#F5F6FA] hover:border-[#2B4EFF] hover:bg-white transition-colors"
                >
                  Read AI Explained
                </Link>
              </div>

              {/* Topic Navigation Pills */}
              <div className="flex flex-wrap gap-2">
                {AI_TOPICS.map((topic) => (
                  <Link
                    key={topic.label}
                    href={topic.href}
                    className="px-3.5 py-1.5 rounded-full bg-white/45 dark:bg-[#182032] border border-[#B4BFD2] dark:border-[#2A354E] hover:border-[#2B4EFF] hover:text-[#2B4EFF] font-heading text-xs font-semibold text-[#172033] dark:text-[#F5F6FA] transition-colors"
                  >
                    {topic.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Right Deep Navy Index Panel */}
            <aside className="lg:col-span-4 rounded-[24px] bg-[#141B2B] text-[#F5F6FA] border border-[#25304A] p-6 shadow-md">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] font-semibold text-[#6E8BFF] block pb-3 mb-4 border-b border-[#25304A]">
                AI Hub Index
              </span>
              <div className="grid grid-cols-2 gap-3.5">
                <Link href="/ai-hub/tools" className="group p-3.5 rounded-2xl bg-[#1C2438] border border-[#2C3754] hover:border-[#2B4EFF] transition-colors">
                  <span className="font-heading text-2xl font-extrabold text-white group-hover:text-[#6E8BFF] block">
                    0{aiTools.length}
                  </span>
                  <span className="text-xs font-heading text-[#A9B3C9]">Tools Reviewed</span>
                </Link>
                <Link href="/ai-hub/basics" className="group p-3.5 rounded-2xl bg-[#1C2438] border border-[#2C3754] hover:border-[#2B4EFF] transition-colors">
                  <span className="font-heading text-2xl font-extrabold text-white group-hover:text-[#6E8BFF] block">
                    0{aiBasics.length}
                  </span>
                  <span className="text-xs font-heading text-[#A9B3C9]">AI Primers</span>
                </Link>
                <Link href="/ai-hub/guides" className="group p-3.5 rounded-2xl bg-[#1C2438] border border-[#2C3754] hover:border-[#2B4EFF] transition-colors">
                  <span className="font-heading text-2xl font-extrabold text-white group-hover:text-[#6E8BFF] block">
                    0{guides.length}
                  </span>
                  <span className="text-xs font-heading text-[#A9B3C9]">Workflow Guides</span>
                </Link>
                <Link href="/ai-hub/experiences" className="group p-3.5 rounded-2xl bg-[#1C2438] border border-[#2C3754] hover:border-[#2B4EFF] transition-colors">
                  <span className="font-heading text-2xl font-extrabold text-white group-hover:text-[#6E8BFF] block">
                    0{aiExperiences.length}
                  </span>
                  <span className="text-xs font-heading text-[#A9B3C9]">Experiments</span>
                </Link>
              </div>
            </aside>
          </div>
        </section>

        {/* 2. INTERACTIVE WORKBENCH */}
        <section className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#F5F7FB] dark:bg-[#131826] p-6 sm:p-10 lg:p-12 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)]">
          <AIHubWorkbench />
        </section>

        {/* 3. FEATURED TOOLS GRID */}
        <section className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#FFFFFF] dark:bg-[#131826] p-6 sm:p-10 lg:p-12 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-4 mb-8 border-b border-[#DFE5F0] dark:border-[#262F44]">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.12em] font-semibold text-[#2B4EFF] dark:text-[#5D7BFF] block mb-1">
                Tool Directory
              </span>
              <h2 className="font-heading text-3xl font-extrabold text-[#172033] dark:text-[#F5F6FA]">
                Featured AI Tools ({featuredTools.length})
              </h2>
            </div>
            <Link
              href="/ai-hub/tools"
              className="font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#2B4EFF] dark:text-[#5D7BFF] hover:underline mt-3 sm:mt-0 inline-flex items-center gap-1"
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
        </section>

        {/* 4. CORE CONCEPTS, WORKFLOW GUIDES & REAL EXPERIMENTS */}
        <section className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#D9E0EB] dark:bg-[#101521] p-6 sm:p-10 lg:p-12 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6 rounded-[24px] bg-[#F5F7FB] dark:bg-[#151C2B] border border-[#C5CFE0] dark:border-[#263047] p-6 sm:p-8">
              <div className="flex items-end justify-between pb-3 mb-2 border-b border-[#D7DFEC] dark:border-[#262F44]">
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#172033] dark:text-[#F5F6FA]">
                  AI Explained ({aiBasics.length})
                </h2>
                <Link href="/ai-hub/basics" className="font-heading text-xs font-bold text-[#2B4EFF] hover:underline">
                  All topics &rarr;
                </Link>
              </div>
              <div className="divide-y divide-[#DFE5F0] dark:divide-[#262F44]">
                {aiBasics.slice(0, 6).map((b, idx) => (
                  <Link
                    key={b.slug}
                    href={`/ai-hub/basics/${b.slug}`}
                    className="group py-4 flex items-start justify-between gap-4"
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="font-mono text-xs font-bold text-[#2B4EFF] pt-1 shrink-0">
                        0{idx + 1}
                      </span>
                      <div>
                        <h3 className="font-heading text-lg font-bold text-[#172033] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] transition-colors">
                          {b.title}
                        </h3>
                        <p className="text-sm text-[#4C566E] dark:text-[#A9B3C9] line-clamp-1 mt-0.5">
                          {b.description}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-mono text-[#6B768E] shrink-0 pt-1">
                      {b.readTime}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 rounded-[24px] bg-[#FFFFFF] dark:bg-[#151C2B] border border-[#C5CFE0] dark:border-[#263047] p-6 sm:p-8">
              <div className="flex items-end justify-between pb-3 mb-2 border-b border-[#D7DFEC] dark:border-[#262F44]">
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#172033] dark:text-[#F5F6FA]">
                  Guides &amp; Experiments
                </h2>
                <Link href="/ai-hub/experiences" className="font-heading text-xs font-bold text-[#2B4EFF] hover:underline">
                  All logs &rarr;
                </Link>
              </div>
              <div className="divide-y divide-[#DFE5F0] dark:divide-[#262F44]">
                {guides.slice(0, 3).map((g) => (
                  <Link key={g.slug} href={`/ai-hub/guides/${g.slug}`} className="group py-4 block">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-mono text-[10px] uppercase tracking-[0.1em] font-semibold text-[#2B4EFF]">
                        Practical Guide · {g.category}
                      </span>
                      <span className="text-xs font-mono text-[#6B768E]">{g.readTime}</span>
                    </div>
                    <h3 className="font-heading text-lg font-bold text-[#172033] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] transition-colors">
                      {g.title}
                    </h3>
                  </Link>
                ))}
                {aiExperiences.slice(0, 3).map((e) => (
                  <Link key={e.slug} href={`/ai-hub/experiences/${e.slug}`} className="group py-4 block">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-mono text-[10px] uppercase tracking-[0.1em] font-semibold text-[#6D4AFF] dark:text-[#957BFF]">
                        Experiment Log · {e.date}
                      </span>
                      <span className="text-xs font-mono text-[#6B768E]">{e.readTime}</span>
                    </div>
                    <h3 className="font-heading text-lg font-bold text-[#172033] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] transition-colors">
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
          heading="Topic Clusters: AI Hub & Tech Articles"
        />
      </main>

      <Footer />
    </div>
  );
}
