import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import AIHubSubnav from "@/components/ai-hub/AIHubSubnav";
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

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F3] dark:bg-[#141412] text-[#252522] dark:text-[#F2EFE9] transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />
      <AIHubSubnav />

      <main className="flex-1">

        {/* Hero */}
        <section className="pt-12 sm:pt-16 pb-12 border-b border-[#E7E3DB] dark:border-[#2B2924] bg-[#FFFFFF] dark:bg-[#1B1A17]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <span className="font-heading text-xs uppercase tracking-[0.1em] text-[#C87550] font-semibold block mb-3">
                  Artificial Intelligence Discovery Space
                </span>
                <h1 className="font-heading text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-[#252522] dark:text-[#F2EFE9] leading-[1.1] mb-5">
                  Understand AI Clearly. Use It Thoughtfully.
                </h1>
                <p className="text-base sm:text-lg text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.7] mb-7 max-w-2xl">
                  Curated tool evaluations, plain-English explanations of generative models, practical everyday workflows, and honest notes from real experiments.
                </p>
                <div className="flex flex-wrap gap-3 mb-8">
                  <Link
                    href="/ai-hub/tools"
                    className="px-5 py-2.5 rounded-[4px] bg-[#252522] dark:bg-[#F2EFE9] text-[#F8F7F3] dark:text-[#141412] font-heading text-sm font-semibold hover:bg-[#C87550] dark:hover:bg-[#C87550] dark:hover:text-white transition-colors"
                  >
                    Browse AI Tools &rarr;
                  </Link>
                  <Link
                    href="/ai-hub/basics"
                    className="px-5 py-2.5 rounded-[4px] border border-[#E7E3DB] dark:border-[#2B2924] bg-[#F8F7F3] dark:bg-[#141412] font-heading text-sm font-semibold text-[#252522] dark:text-[#F2EFE9] hover:border-[#C87550] transition-colors"
                  >
                    Read AI Explained
                  </Link>
                  <Link
                    href="/ai-hub/experiences"
                    className="px-5 py-2.5 rounded-[4px] border border-[#E7E3DB] dark:border-[#2B2924] bg-[#F8F7F3] dark:bg-[#141412] font-heading text-sm font-semibold text-[#252522] dark:text-[#F2EFE9] hover:border-[#C87550] transition-colors"
                  >
                    View Experiments
                  </Link>
                </div>

                {/* Hub Quick Index */}
                <div className="pt-5 border-t border-[#E7E3DB] dark:border-[#2B2924] grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                  <div>
                    <span className="font-heading text-lg font-bold text-[#252522] dark:text-[#F2EFE9] block">{aiTools.length}</span>
                    <span className="text-[#5E5B54] dark:text-[#B5B1A8] font-medium">Tools Evaluated</span>
                  </div>
                  <div>
                    <span className="font-heading text-lg font-bold text-[#252522] dark:text-[#F2EFE9] block">{aiBasics.length}</span>
                    <span className="text-[#5E5B54] dark:text-[#B5B1A8] font-medium">AI Explained Guides</span>
                  </div>
                  <div>
                    <span className="font-heading text-lg font-bold text-[#252522] dark:text-[#F2EFE9] block">{guides.length}</span>
                    <span className="text-[#5E5B54] dark:text-[#B5B1A8] font-medium">Workflow Playbooks</span>
                  </div>
                  <div>
                    <span className="font-heading text-lg font-bold text-[#252522] dark:text-[#F2EFE9] block">{aiExperiences.length}</span>
                    <span className="text-[#5E5B54] dark:text-[#B5B1A8] font-medium">Real Build Logs</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <figure className="border border-[#E7E3DB] dark:border-[#2B2924] bg-[#EEEAE2] dark:bg-[#24221E] overflow-hidden group">
                  <div className="relative h-64 sm:h-72 w-full overflow-hidden">
                    <Image
                      src="/images/editorial/ai-editorial.jpg"
                      alt="Layered sculpted architectural paper artwork illustrating machine intelligence"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover group-hover:scale-[1.02] transition-transform duration-700"
                    />
                  </div>
                  <figcaption className="px-4 py-2.5 text-xs text-[#5E5B54] dark:text-[#B5B1A8] bg-[#F8F7F3] dark:bg-[#141412] border-t border-[#E7E3DB] dark:border-[#2B2924] flex items-center justify-between">
                    <span>AI Hub · Tools, Primers &amp; Applied Workflows</span>
                    <span className="font-heading text-[11px] uppercase tracking-[0.08em] font-semibold text-[#C87550]">
                      Curated Desk
                    </span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* Six AI Hub Collections */}
        <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="pb-5 mb-8 border-b border-[#E7E3DB] dark:border-[#2B2924] flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="font-heading text-xs uppercase tracking-[0.08em] font-semibold text-[#C87550] block mb-1">
                Navigation Spaces
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#252522] dark:text-[#F2EFE9]">
                Everything Inside the AI Hub
              </h2>
            </div>
            <span className="text-xs font-heading font-medium text-[#5E5B54] dark:text-[#B5B1A8]">
              6 curated pathways across practice &amp; theory
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { label: "01 · Tools", title: "AI Tools", href: "/ai-hub/tools", desc: "Practical evaluations of ChatGPT, Claude, Gemini, Perplexity, Cursor, and Canva." },
              { label: "02 · Foundations", title: "AI Explained", href: "/ai-hub/basics", desc: "Clear breakdowns of Artificial Intelligence, Machine Learning, LLMs, and Computer Vision." },
              { label: "03 · Creation", title: "Generative AI", href: "/ai-hub/basics/what-is-generative-ai", desc: "How models synthesize text, images, code, and structured outputs responsibly." },
              { label: "04 · Workflows", title: "AI Applications", href: "/ai-hub/guides", desc: "Real-world workflows for writing, study research, design, and coding tasks." },
              { label: "05 · Build Logs", title: "AI Experiments", href: "/ai-hub/experiences", desc: "Honest case notes testing AI in web architecture and content generation." },
              { label: "06 · Horizon", title: "Emerging Technologies", href: "/learn/artificial-intelligence", desc: "Multi-chapter guides on autonomous agents, RAG pipelines, IoT, and deep neural networks." },
            ].map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group p-6 bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] hover:border-[#C87550] editorial-card flex flex-col justify-between"
              >
                <div>
                  <span className="font-heading text-[11px] uppercase tracking-[0.08em] text-[#C87550] font-semibold block mb-2">
                    {item.label}
                  </span>
                  <h3 className="font-heading text-xl font-bold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.65]">
                    {item.desc}
                  </p>
                </div>
                <span className="mt-5 pt-3 border-t border-[#E7E3DB] dark:border-[#2B2924] font-heading text-xs font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors">
                  Explore section &rarr;
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Highlighted Picks Across Collections */}
        <section className="py-14 bg-[#FFFFFF] dark:bg-[#1B1A17] border-t border-[#E7E3DB] dark:border-[#2B2924]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

            {/* AI Tools Preview */}
            <div>
              <div className="flex items-center justify-between mb-5 pb-3 border-b border-[#E7E3DB] dark:border-[#2B2924]">
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#252522] dark:text-[#F2EFE9]">
                  Evaluated AI Tools ({aiTools.length})
                </h2>
                <Link href="/ai-hub/tools" className="font-heading text-xs font-semibold text-[#C87550] hover:underline">
                  View directory &rarr;
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {aiTools.slice(0, 4).map((tool) => (
                  <Link
                    key={tool.slug}
                    href={`/ai-hub/tools/${tool.slug}`}
                    className="group p-5 bg-[#F8F7F3] dark:bg-[#141412] border border-[#E7E3DB] dark:border-[#2B2924] hover:border-[#C87550] editorial-card flex flex-col justify-between"
                  >
                    <div>
                      <span className="font-heading text-[11px] uppercase tracking-[0.08em] font-semibold text-[#C87550] block mb-1.5">
                        {tool.category} · {tool.pricing}
                      </span>
                      <h3 className="font-heading text-base font-bold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors mb-1.5">
                        {tool.name}
                      </h3>
                      <p className="text-xs text-[#5E5B54] dark:text-[#B5B1A8] leading-relaxed line-clamp-2">
                        {tool.description}
                      </p>
                    </div>
                    <span className="mt-4 pt-2.5 border-t border-[#E7E3DB] dark:border-[#2B2924] font-heading text-xs font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550]">
                      Read review &rarr;
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* AI Basics & Guides */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-6">
              <div>
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#E7E3DB] dark:border-[#2B2924]">
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#252522] dark:text-[#F2EFE9]">
                    AI Explained ({aiBasics.length})
                  </h2>
                  <Link href="/ai-hub/basics" className="font-heading text-xs font-semibold text-[#C87550] hover:underline">
                    All basics &rarr;
                  </Link>
                </div>
                <div className="divide-y divide-[#E7E3DB] dark:divide-[#2B2924] border border-[#E7E3DB] dark:border-[#2B2924] bg-[#F8F7F3] dark:bg-[#141412]">
                  {aiBasics.slice(0, 4).map((b, idx) => (
                    <Link
                      key={b.slug}
                      href={`/ai-hub/basics/${b.slug}`}
                      className="group flex items-start gap-4 p-4 hover:bg-[#FFFFFF] dark:hover:bg-[#1B1A17] transition-colors"
                    >
                      <span className="font-heading text-xs font-bold text-[#C87550] pt-1">
                        0{idx + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-heading text-base font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors">
                          {b.title}
                        </h3>
                        <p className="text-xs text-[#5E5B54] dark:text-[#B5B1A8] line-clamp-1 mt-0.5">
                          {b.description}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#E7E3DB] dark:border-[#2B2924]">
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#252522] dark:text-[#F2EFE9]">
                    Guides &amp; Experiments ({guides.length + aiExperiences.length})
                  </h2>
                  <Link href="/ai-hub/experiences" className="font-heading text-xs font-semibold text-[#C87550] hover:underline">
                    All logs &rarr;
                  </Link>
                </div>
                <div className="divide-y divide-[#E7E3DB] dark:divide-[#2B2924] border border-[#E7E3DB] dark:border-[#2B2924] bg-[#F8F7F3] dark:bg-[#141412]">
                  {guides.slice(0, 2).map((g) => (
                    <Link
                      key={g.slug}
                      href={`/ai-hub/guides/${g.slug}`}
                      className="group block p-4 hover:bg-[#FFFFFF] dark:hover:bg-[#1B1A17] transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2 mb-0.5">
                        <span className="font-heading text-[10px] uppercase tracking-[0.08em] font-semibold text-[#C87550]">
                          Workflow Guide
                        </span>
                        <span className="text-[11px] text-[#5E5B54] dark:text-[#B5B1A8]">{g.readTime}</span>
                      </div>
                      <h3 className="font-heading text-base font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors">
                        {g.title}
                      </h3>
                    </Link>
                  ))}
                  {aiExperiences.slice(0, 2).map((e) => (
                    <Link
                      key={e.slug}
                      href={`/ai-hub/experiences/${e.slug}`}
                      className="group block p-4 hover:bg-[#FFFFFF] dark:hover:bg-[#1B1A17] transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2 mb-0.5">
                        <span className="font-heading text-[10px] uppercase tracking-[0.08em] font-semibold text-[#4E6B5C] dark:text-[#7BA08C]">
                          Experiment Log
                        </span>
                        <span className="text-[11px] text-[#5E5B54] dark:text-[#B5B1A8]">{e.readTime}</span>
                      </div>
                      <h3 className="font-heading text-base font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors">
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
          heading="Topic Clusters: AI Hub &amp; Tech Articles"
        />

      </main>

      <Footer />
    </div>
  );
}
