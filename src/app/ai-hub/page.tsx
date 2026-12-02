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
                <p className="font-heading text-xs uppercase tracking-[0.1em] text-[#C87550] font-semibold mb-3">
                  Artificial Intelligence Publication Desk
                </p>
                <h1 className="font-heading text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-[#252522] dark:text-[#F2EFE9] leading-[1.12] mb-5">
                  Understand AI Clearly. Use It Thoughtfully.
                </h1>
                <p className="text-base sm:text-lg text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.7] mb-7 max-w-2xl">
                  Curated tool reviews, plain-English explanations of generative models, practical everyday workflows, and honest notes from real experiments.
                </p>
                <div className="flex flex-wrap gap-3">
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
                </div>
              </div>

              <div className="lg:col-span-5">
                <figure className="border border-[#E7E3DB] dark:border-[#2B2924] bg-[#EEEAE2] dark:bg-[#24221E] overflow-hidden">
                  <div className="relative h-60 sm:h-64 w-full">
                    <Image
                      src="/images/editorial/ai-editorial.jpg"
                      alt="Layered sculpted architectural paper artwork illustrating machine intelligence"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="px-4 py-2 text-xs text-[#77746D] dark:text-[#A6A299] bg-[#F8F7F3] dark:bg-[#141412] border-t border-[#E7E3DB] dark:border-[#2B2924]">
                    AI Hub · Tools, Plain-English Primers &amp; Workflows
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* Six AI Hub Collections */}
        <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="pb-5 mb-8 border-b border-[#E7E3DB] dark:border-[#2B2924]">
            <span className="font-heading text-xs uppercase tracking-[0.08em] font-semibold text-[#5E5B54] dark:text-[#B5B1A8] block mb-1">
              Collections
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#252522] dark:text-[#F2EFE9]">
              Everything Inside the AI Hub
            </h2>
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
                className="group p-6 bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] hover:border-[#C87550] transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="font-heading text-[11px] uppercase tracking-[0.08em] text-[#C87550] font-semibold block mb-2">
                    {item.label}
                  </span>
                  <h3 className="font-heading text-xl font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.65]">
                    {item.desc}
                  </p>
                </div>
                <span className="mt-5 pt-3 border-t border-[#E7E3DB] dark:border-[#2B2924] font-heading text-xs font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550]">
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
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#252522] dark:text-[#F2EFE9]">
                  Evaluated AI Tools ({aiTools.length})
                </h2>
                <Link href="/ai-hub/tools" className="font-heading text-xs font-semibold text-[#C87550] hover:underline">
                  View all &rarr;
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {aiTools.slice(0, 4).map((tool) => (
                  <Link
                    key={tool.slug}
                    href={`/ai-hub/tools/${tool.slug}`}
                    className="p-5 bg-[#F8F7F3] dark:bg-[#141412] border border-[#E7E3DB] dark:border-[#2B2924] hover:border-[#C87550] transition-colors"
                  >
                    <span className="font-heading text-[11px] uppercase tracking-[0.08em] font-semibold text-[#C87550] block mb-1">
                      {tool.category} · {tool.pricing}
                    </span>
                    <h3 className="font-heading text-base font-semibold text-[#252522] dark:text-[#F2EFE9] mb-1.5">
                      {tool.name}
                    </h3>
                    <p className="text-xs text-[#5E5B54] dark:text-[#B5B1A8] leading-relaxed line-clamp-2">
                      {tool.description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>

            {/* AI Basics & Guides */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-8 border-t border-[#E7E3DB] dark:border-[#2B2924]">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#252522] dark:text-[#F2EFE9]">
                    AI Explained ({aiBasics.length})
                  </h2>
                  <Link href="/ai-hub/basics" className="font-heading text-xs font-semibold text-[#C87550] hover:underline">
                    All basics &rarr;
                  </Link>
                </div>
                <div className="space-y-3">
                  {aiBasics.slice(0, 4).map((b) => (
                    <Link
                      key={b.slug}
                      href={`/ai-hub/basics/${b.slug}`}
                      className="block p-4 bg-[#F8F7F3] dark:bg-[#141412] border border-[#E7E3DB] dark:border-[#2B2924] hover:border-[#C87550] transition-colors"
                    >
                      <h3 className="font-heading text-base font-semibold text-[#252522] dark:text-[#F2EFE9]">
                        {b.title}
                      </h3>
                      <p className="text-xs text-[#5E5B54] dark:text-[#B5B1A8] line-clamp-1 mt-0.5">
                        {b.description}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#252522] dark:text-[#F2EFE9]">
                    Guides &amp; Experiments ({guides.length + aiExperiences.length})
                  </h2>
                  <Link href="/ai-hub/guides" className="font-heading text-xs font-semibold text-[#C87550] hover:underline">
                    All guides &rarr;
                  </Link>
                </div>
                <div className="space-y-3">
                  {guides.slice(0, 2).map((g) => (
                    <Link
                      key={g.slug}
                      href={`/ai-hub/guides/${g.slug}`}
                      className="block p-4 bg-[#F8F7F3] dark:bg-[#141412] border border-[#E7E3DB] dark:border-[#2B2924] hover:border-[#C87550] transition-colors"
                    >
                      <h3 className="font-heading text-base font-semibold text-[#252522] dark:text-[#F2EFE9]">
                        {g.title}
                      </h3>
                      <p className="text-xs text-[#5E5B54] dark:text-[#B5B1A8] line-clamp-1 mt-0.5">
                        {g.description}
                      </p>
                    </Link>
                  ))}
                  {aiExperiences.slice(0, 2).map((e) => (
                    <Link
                      key={e.slug}
                      href={`/ai-hub/experiences/${e.slug}`}
                      className="block p-4 bg-[#F8F7F3] dark:bg-[#141412] border border-[#E7E3DB] dark:border-[#2B2924] hover:border-[#C87550] transition-colors"
                    >
                      <h3 className="font-heading text-base font-semibold text-[#252522] dark:text-[#F2EFE9]">
                        {e.title}
                      </h3>
                      <p className="text-xs text-[#5E5B54] dark:text-[#B5B1A8] line-clamp-1 mt-0.5">
                        {e.description}
                      </p>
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
