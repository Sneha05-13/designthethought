import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Sparkles } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import AIHubSubnav from "@/components/ai-hub/AIHubSubnav";
import AIHubWorkbench from "@/components/ai-hub/AIHubWorkbench";
import AIToolCard from "@/components/ai-hub/AIToolCard";
import AsyncMediumFeed from "@/components/medium/AsyncMediumFeed";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/common/PageHero";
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
  { label: "Build Logs", href: "/my-journey" },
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
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />
      <AIHubSubnav />

      <main className="flex-1 w-full">
        {/* 1. AI HUB CENTERED HERO + DIRECTORY METRICS */}
        <PageHero
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "AI Hub" },
          ]}
          badge={
            <>
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>AI Discovery &amp; Knowledge Space</span>
            </>
          }
          title="Understand AI clearly."
          titleAccent="Apply it thoughtfully."
          subtitle="Curated evaluations of ChatGPT, Claude, Gemini, Perplexity, and Cursor alongside clear primers on Generative AI, LLMs, Machine Learning, and autonomous AI Agents."
          primaryCta={{
            label: `Browse All ${aiTools.length} AI Tools`,
            href: "/ai-hub/tools",
            icon: <ArrowRight className="w-4 h-4" aria-hidden="true" />,
          }}
          secondaryCta={{
            label: "Read AI Explained",
            href: "/ai-hub/basics",
          }}
        >
          {/* Compact Real Index Strip & Topic Pills */}
          <div className="max-w-5xl mx-auto space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              <Link
                href="/ai-hub/tools"
                className="group p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 dtt-card text-center"
              >
                <span className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-blue-400 block">
                  0{aiTools.length}
                </span>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Tools Reviewed
                </span>
              </Link>
              <Link
                href="/ai-hub/basics"
                className="group p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 dtt-card text-center"
              >
                <span className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-blue-400 block">
                  0{aiBasics.length}
                </span>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  AI Primers
                </span>
              </Link>
              <Link
                href="/ai-hub/guides"
                className="group p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 dtt-card text-center"
              >
                <span className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-blue-400 block">
                  0{guides.length}
                </span>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Workflow Guides
                </span>
              </Link>
              <Link
                href="/my-journey"
                className="group p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 dtt-card text-center"
              >
                <span className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-blue-400 block">
                  0{aiExperiences.length}
                </span>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Build Logs
                </span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              {AI_TOPICS.map((topic) => (
                <Link
                  key={topic.label}
                  href={topic.href}
                  className="px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 hover:text-[#2563EB] dark:hover:text-blue-400 text-xs font-semibold text-slate-700 dark:text-slate-300 transition-colors"
                >
                  {topic.label}
                </Link>
              ))}
            </div>
          </div>
        </PageHero>

        {/* 2. INTERACTIVE WORKBENCH */}
        <section className="w-full bg-white dark:bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
            <AIHubWorkbench />
          </div>
        </section>

        {/* 2B. FILTERABLE AI HUB TOPIC EXPLORER */}
        <section className="w-full border-t border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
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
        <section className="w-full border-t border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-5 mb-8 border-b border-slate-200/80 dark:border-slate-800">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400 block mb-1">
                  Tool Directory
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  Featured AI Tools ({featuredTools.length})
                </h2>
              </div>
              <Link
                href="/ai-hub/tools"
                className="font-heading text-xs font-semibold text-[#2563EB] dark:text-blue-400 hover:underline mt-3 sm:mt-0 inline-flex items-center gap-1"
              >
                <span>Search &amp; Filter All {aiTools.length} Tools</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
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
          band="soft"
        />

        {/* 4. CORE CONCEPTS, WORKFLOW GUIDES & REAL EXPERIMENTS */}
        <section className="w-full border-t border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-6 rounded-2xl bg-slate-50/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
                <div className="flex items-end justify-between pb-4 mb-2 border-b border-slate-200/80 dark:border-slate-800">
                  <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                    AI Explained ({aiBasics.length})
                  </h2>
                  <Link href="/ai-hub/basics" className="font-heading text-xs font-semibold text-[#2563EB] dark:text-blue-400 hover:underline">
                    All topics &rarr;
                  </Link>
                </div>
                <div className="divide-y divide-slate-200/70 dark:divide-slate-800">
                  {aiBasics.slice(0, 6).map((b, idx) => (
                    <Link
                      key={b.slug}
                      href={`/ai-hub/basics/${b.slug}`}
                      className="group py-4 flex items-start justify-between gap-4"
                    >
                      <div className="flex items-start gap-3.5">
                        <span className="font-mono text-xs font-bold text-[#2563EB] dark:text-blue-400 pt-1 shrink-0">
                          0{idx + 1}
                        </span>
                        <div>
                          <h3 className="font-heading text-base sm:text-lg font-bold text-slate-900 dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-blue-400 transition-colors">
                            {b.title}
                          </h3>
                          <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-1 mt-0.5">
                            {b.description}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-mono text-slate-500 dark:text-slate-400 shrink-0 pt-1">
                        {b.readTime}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-2xs">
                <div className="flex items-end justify-between pb-4 mb-2 border-b border-slate-200/80 dark:border-slate-800">
                  <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                    Guides &amp; Experiments
                  </h2>
                  <Link href="/my-journey" className="font-heading text-xs font-semibold text-[#2563EB] dark:text-blue-400 hover:underline">
                    All logs &rarr;
                  </Link>
                </div>
                <div className="divide-y divide-slate-200/70 dark:divide-slate-800">
                  {guides.slice(0, 3).map((g) => (
                    <Link key={g.slug} href={`/ai-hub/guides/${g.slug}`} className="group py-4 block">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-[11px] font-semibold text-[#2563EB] dark:text-blue-400">
                          Practical Guide · {g.category}
                        </span>
                        <span className="text-xs font-mono text-slate-500 dark:text-slate-400">{g.readTime}</span>
                      </div>
                      <h3 className="font-heading text-base sm:text-lg font-bold text-slate-900 dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-blue-400 transition-colors">
                        {g.title}
                      </h3>
                    </Link>
                  ))}
                  {aiExperiences.slice(0, 3).map((e) => (
                    <Link key={e.slug} href={`/my-journey#${e.slug}`} className="group py-4 block">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-[11px] font-semibold text-[#2563EB] dark:text-blue-400">
                          Experiment Log · {e.date}
                        </span>
                        <span className="text-xs font-mono text-slate-500 dark:text-slate-400">{e.readTime}</span>
                      </div>
                      <h3 className="font-heading text-base sm:text-lg font-bold text-slate-900 dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-blue-400 transition-colors">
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
