import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import AIHubSubnav from "@/components/ai-hub/AIHubSubnav";
import AIHubWorkbench from "@/components/ai-hub/AIHubWorkbench";
import AIToolCard from "@/components/ai-hub/AIToolCard";
import AsyncMediumFeed from "@/components/medium/AsyncMediumFeed";
import Footer from "@/components/layout/Footer";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import TopicClusterLinks from "@/components/seo/TopicClusterLinks";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import { aiTools } from "@/data/aiTools";
import { aiBasics } from "@/data/aiBasics";
import { guides } from "@/data/guides";
import { aiExperiences } from "@/data/aiExperiences";
import HubResourceExplorer from "@/components/sections/HubResourceExplorer";
import {
  AI_HUB_CATEGORIES,
  getAiHubDiscoveryResources,
} from "@/data/platformCatalog";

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
  { label: "Machine Learning", href: "/articles/ai-vs-machine-learning-vs-deep-learning" },
  { label: "AI Tools", href: "/ai-hub/tools" },
  { label: "Practical AI Guides", href: "/ai-hub/guides" },
  { label: "Build Logs & AI Experiments", href: "/my-journey" },
];

export const revalidate = 900;

export default function AIHubPage() {
  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "AI Hub", url: "/ai-hub" },
    ],
    siteConfig.url
  );

  const featuredTools = aiTools.filter((t) => t.featured);
  const discoveryResources = getAiHubDiscoveryResources();

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#F4F9FD] dark:bg-[#0F1821] text-[#283D50] dark:text-[#EAF2F8] transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />
      <AIHubSubnav />

      <main className="flex-1 w-full">
        {/* 1. AI HUB EDITORIAL HERO */}
        <section className="w-full bg-[#F4F9FD] dark:bg-[#0F1821] py-12 sm:py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-8">
              <span className="inline-block font-mono text-[11px] uppercase tracking-[0.14em] font-semibold text-[#527D9D] dark:text-[#7DAAC9] mb-4">
                AI Discovery &amp; Knowledge Space
              </span>

              <h1 className="font-heading text-4xl sm:text-5xl lg:text-[52px] font-extrabold tracking-[-0.025em] text-[#283D50] dark:text-[#EAF2F8] leading-[1.08] mb-5">
                Understand AI Clearly.
                <br />
                <span className="text-[#527D9D] dark:text-[#7DAAC9]">Apply It Thoughtfully.</span>
              </h1>

              <p className="text-base sm:text-[17px] text-[#687A89] dark:text-[#9BB0C2] leading-[1.72] max-w-2xl mb-8">
                Curated evaluations of ChatGPT, Claude, Gemini, Perplexity, and Cursor alongside clear primers on Generative AI, LLMs, Machine Learning, and autonomous AI Agents.
              </p>

              <div className="flex flex-wrap gap-3 mb-8">
                <Link
                  href="/ai-hub/tools"
                  className="px-5 py-2.5 rounded-[6px] bg-[#283D50] dark:bg-[#527D9D] text-white font-heading text-xs uppercase tracking-[0.08em] font-bold hover:bg-[#527D9D] dark:hover:bg-[#7DAAC9] transition-colors inline-flex items-center gap-2"
                >
                  <span>Browse All {aiTools.length} AI Tools</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/ai-hub/basics"
                  className="px-5 py-2.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] font-heading text-xs uppercase tracking-[0.08em] font-bold text-[#283D50] dark:text-[#EAF2F8] hover:border-[#A9CCE5] hover:text-[#527D9D] transition-colors"
                >
                  Read AI Explained
                </Link>
              </div>

              {/* Topic Navigation Tags */}
              <div className="flex flex-wrap gap-2">
                {AI_TOPICS.map((topic) => (
                  <Link
                    key={topic.label}
                    href={topic.href}
                    className="px-3.5 py-1.5 rounded-[6px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] hover:border-[#A9CCE5] hover:text-[#527D9D] font-heading text-xs font-semibold text-[#283D50] dark:text-[#EAF2F8] transition-colors"
                  >
                    {topic.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Right Powder Blue Index Panel */}
            <aside className="lg:col-span-4 rounded-[8px] bg-[#E5F1FA] dark:bg-[#172837] border border-[#DCE8F1] dark:border-[#24384A] p-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] font-semibold text-[#527D9D] dark:text-[#7DAAC9] block pb-3 mb-4 border-b border-[#DCE8F1] dark:border-[#24384A]">
                AI Hub Index
              </span>
              <div className="grid grid-cols-2 gap-3.5">
                <Link href="/ai-hub/tools" className="group p-3.5 rounded-[6px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] hover:border-[#A9CCE5] transition-colors">
                  <span className="font-heading text-2xl font-extrabold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] block">
                    0{aiTools.length}
                  </span>
                  <span className="text-xs font-heading text-[#687A89] dark:text-[#9BB0C2]">Tools Reviewed</span>
                </Link>
                <Link href="/ai-hub/basics" className="group p-3.5 rounded-[6px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] hover:border-[#A9CCE5] transition-colors">
                  <span className="font-heading text-2xl font-extrabold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] block">
                    0{aiBasics.length}
                  </span>
                  <span className="text-xs font-heading text-[#687A89] dark:text-[#9BB0C2]">AI Primers</span>
                </Link>
                <Link href="/ai-hub/guides" className="group p-3.5 rounded-[6px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] hover:border-[#A9CCE5] transition-colors">
                  <span className="font-heading text-2xl font-extrabold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] block">
                    0{guides.length}
                  </span>
                  <span className="text-xs font-heading text-[#687A89] dark:text-[#9BB0C2]">Workflow Guides</span>
                </Link>
                <Link href="/my-journey" className="group p-3.5 rounded-[6px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] hover:border-[#A9CCE5] transition-colors">
                  <span className="font-heading text-2xl font-extrabold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] block">
                    0{aiExperiences.length}
                  </span>
                  <span className="text-xs font-heading text-[#687A89] dark:text-[#9BB0C2]">Build Logs</span>
                </Link>
              </div>
            </aside>
          </div>
        </section>

        {/* 2. INTERACTIVE WORKBENCH */}
        <section className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
            <AIHubWorkbench />
          </div>
        </section>

        {/* 2B. FILTERABLE AI HUB TOPIC EXPLORER */}
        <section className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
            <HubResourceExplorer
              items={discoveryResources}
              categories={AI_HUB_CATEGORIES}
              eyebrow="Organized AI Discovery"
              heading="Browse Tools, Tutorials, Comparisons & Guides"
              searchPlaceholder="Filter AI tools, Python with AI, students, design..."
            />
          </div>
        </section>

        {/* 3. FEATURED TOOLS GRID */}
        <section className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#EAF3FA] dark:bg-[#13222F]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-4 mb-8 border-b border-[#DCE8F1] dark:border-[#24384A]">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-[#527D9D] dark:text-[#7DAAC9] block mb-1">
                  Tool Directory
                </span>
                <h2 className="font-heading text-3xl font-extrabold text-[#283D50] dark:text-[#EAF2F8]">
                  Featured AI Tools ({featuredTools.length})
                </h2>
              </div>
              <Link
                href="/ai-hub/tools"
                className="font-heading text-xs uppercase tracking-[0.08em] font-bold text-[#527D9D] dark:text-[#7DAAC9] hover:underline mt-3 sm:mt-0 inline-flex items-center gap-1"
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

        {/* 3B. MEDIUM AI HUB ARTICLES */}
        <AsyncMediumFeed
          section="ai-hub"
          eyebrow="Medium · AI Hub"
          heading="Latest AI & Machine Learning Articles"
          subheading="Recent Medium posts covering Artificial Intelligence, Chatbots, Large Language Models, Machine Learning, and practical AI."
          band="white"
        />

        {/* 4. CORE CONCEPTS, WORKFLOW GUIDES & REAL EXPERIMENTS */}
        <section className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#E5F1FA] dark:bg-[#172837]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-6 rounded-[8px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] p-6 sm:p-8">
                <div className="flex items-end justify-between pb-3 mb-2 border-b border-[#DCE8F1] dark:border-[#24384A]">
                  <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#283D50] dark:text-[#EAF2F8]">
                    AI Explained ({aiBasics.length})
                  </h2>
                  <Link href="/ai-hub/basics" className="font-heading text-xs font-bold text-[#527D9D] hover:underline">
                    All topics &rarr;
                  </Link>
                </div>
                <div className="divide-y divide-[#DCE8F1] dark:divide-[#24384A]">
                  {aiBasics.slice(0, 6).map((b, idx) => (
                    <Link
                      key={b.slug}
                      href={`/ai-hub/basics/${b.slug}`}
                      className="group py-4 flex items-start justify-between gap-4"
                    >
                      <div className="flex items-start gap-3.5">
                        <span className="font-mono text-xs font-bold text-[#527D9D] dark:text-[#7DAAC9] pt-1 shrink-0">
                          0{idx + 1}
                        </span>
                        <div>
                          <h3 className="font-heading text-lg font-bold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] transition-colors">
                            {b.title}
                          </h3>
                          <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] line-clamp-1 mt-0.5">
                            {b.description}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-mono text-[#687A89] shrink-0 pt-1">
                        {b.readTime}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 rounded-[8px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] p-6 sm:p-8">
                <div className="flex items-end justify-between pb-3 mb-2 border-b border-[#DCE8F1] dark:border-[#24384A]">
                  <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#283D50] dark:text-[#EAF2F8]">
                    Guides &amp; Experiments
                  </h2>
                  <Link href="/my-journey" className="font-heading text-xs font-bold text-[#527D9D] hover:underline">
                    All logs &rarr;
                  </Link>
                </div>
                <div className="divide-y divide-[#DCE8F1] dark:divide-[#24384A]">
                  {guides.slice(0, 3).map((g) => (
                    <Link key={g.slug} href={`/ai-hub/guides/${g.slug}`} className="group py-4 block">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-mono text-[10px] uppercase tracking-[0.08em] font-semibold text-[#527D9D] dark:text-[#7DAAC9]">
                          Practical Guide · {g.category}
                        </span>
                        <span className="text-xs font-mono text-[#687A89]">{g.readTime}</span>
                      </div>
                      <h3 className="font-heading text-lg font-bold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] transition-colors">
                        {g.title}
                      </h3>
                    </Link>
                  ))}
                  {aiExperiences.slice(0, 3).map((e) => (
                    <Link key={e.slug} href={`/my-journey#${e.slug}`} className="group py-4 block">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-mono text-[10px] uppercase tracking-[0.08em] font-semibold text-[#527D9D] dark:text-[#7DAAC9]">
                          Experiment Log · {e.date}
                        </span>
                        <span className="text-xs font-mono text-[#687A89]">{e.readTime}</span>
                      </div>
                      <h3 className="font-heading text-lg font-bold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] transition-colors">
                        {e.title}
                      </h3>
                    </Link>
                  ))}
                </div>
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
