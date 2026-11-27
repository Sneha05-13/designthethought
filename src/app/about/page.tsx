import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Design The Thought, an independent publication covering AI, future technology, startups, business, design and digital growth.",
  alternates: {
    canonical: `${siteConfig.url}/about`,
  },
  openGraph: {
    title: `About Us | ${siteConfig.name}`,
    description: "Learn about Design The Thought, an independent publication covering AI, future technology, startups, business, design and digital growth.",
    url: `${siteConfig.url}/about`,
    siteName: siteConfig.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `About Us | ${siteConfig.name}`,
    description: "Learn about Design The Thought, an independent publication covering AI, future technology, startups, business, design and digital growth.",
  },
};

export default function AboutPage() {
  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "About", url: "/about" },
    ],
    siteConfig.url
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] dark:bg-[#0B0D13] text-neutral-900 dark:text-neutral-100 transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />

      <main className="flex-1">
        {/* Header */}
        <section className="pt-12 pb-10 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0E111A] transition-colors">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-neutral-500 dark:text-neutral-400 mb-5" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-neutral-900 dark:hover:text-white transition-colors">Dispatch</Link>
              <span className="text-neutral-300 dark:text-neutral-700">/</span>
              <span className="text-neutral-900 dark:text-neutral-100">About</span>
            </nav>

            <span className="text-[11px] font-mono uppercase tracking-[0.2em] font-semibold text-neutral-500 dark:text-neutral-400 mb-2 block">
              About the Publication
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-neutral-950 dark:text-neutral-50 mb-4">
              Ideas. Innovation. Growth.
            </h1>
            <p className="font-serif italic text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-2xl">
              Design The Thought is an independent digital publication exploring frontier artificial intelligence, software architecture, solo entrepreneurship, visual design systems, and digital growth.
            </p>
          </div>
        </section>

        {/* Narrative Content */}
        <section className="py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-10">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-neutral-950 dark:text-white mb-4">
                Our Editorial Mission
              </h2>
              <p className="text-neutral-700 dark:text-neutral-300 text-lg leading-relaxed font-normal mb-4 font-sans">
                Technology is moving faster than ever, yet most coverage remains trapped between breathless investor hype and low-effort algorithmic summaries. Design The Thought was founded to provide grounded, practitioner-tested analysis for builders, founders, and designers.
              </p>
              <p className="text-neutral-700 dark:text-neutral-300 text-lg leading-relaxed font-normal font-sans">
                We write for software engineers building agentic workflows, solo founders launching profitable digital businesses, and creative visual designers leveraging modern generative suites without sacrificing craft or taste.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
              <div className="p-6 bg-white dark:bg-[#0E111A] border border-neutral-200 dark:border-neutral-800">
                <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-500 mb-2 block">
                  Pillar 01
                </span>
                <h3 className="font-serif text-lg font-bold text-neutral-900 dark:text-white mb-2">AI &amp; Tech</h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed font-sans">
                  Rigorous guides, prompt architecture, autonomous agent tool calling, and API design lessons.
                </p>
              </div>

              <div className="p-6 bg-white dark:bg-[#0E111A] border border-neutral-200 dark:border-neutral-800">
                <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-500 mb-2 block">
                  Pillar 02
                </span>
                <h3 className="font-serif text-lg font-bold text-neutral-900 dark:text-white mb-2">Startups &amp; Biz</h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed font-sans">
                  Solo founder economics, micro-SaaS case studies, asynchronous systems, and scalable digital assets.
                </p>
              </div>

              <div className="p-6 bg-white dark:bg-[#0E111A] border border-neutral-200 dark:border-neutral-800">
                <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-500 mb-2 block">
                  Pillar 03
                </span>
                <h3 className="font-serif text-lg font-bold text-neutral-900 dark:text-white mb-2">Design &amp; Growth</h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed font-sans">
                  Canva Magic Studio workflows, Pinterest traffic systems, UI design tokens, and personal branding.
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-neutral-200 dark:border-neutral-800">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-neutral-950 dark:text-white mb-4">
                The Integrated AI Hub
              </h2>
              <p className="text-neutral-700 dark:text-neutral-300 text-lg leading-relaxed font-normal mb-4 font-sans">
                Design The Thought proudly maintains the{" "}
                <Link href="/ai-hub" className="text-neutral-950 dark:text-white underline underline-offset-4 hover:text-neutral-600 dark:hover:text-neutral-300">
                  AI Hub
                </Link>{" "}
                as an active, fully integrated section. Inside, you will find extensive beginner guides, deep directory evaluations of major AI tools (Claude, ChatGPT, Cursor, Gamma, Canva, Gemini, Perplexity), and real-world experiments.
              </p>
            </div>

            <div className="p-6 sm:p-8 bg-white dark:bg-[#0E111A] border border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="font-serif text-xl font-bold text-neutral-900 dark:text-white mb-1">
                  Have a story tip, proposal, or inquiry?
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 font-sans">
                  We welcome thoughtful correspondence from developers, practitioners, and writers.
                </p>
              </div>
              <Link
                href="/contact"
                className="px-6 py-3 bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 font-mono text-xs uppercase tracking-wider font-semibold hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors shrink-0"
              >
                Contact Editorial &rarr;
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
