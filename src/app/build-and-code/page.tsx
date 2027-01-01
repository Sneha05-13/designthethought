import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Code2, Terminal, Cpu, Palette } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/common/PageHero";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import HubResourceExplorer from "@/components/sections/HubResourceExplorer";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import {
  BUILD_CODE_CATEGORIES,
  getBuildAndCodeResources,
} from "@/data/platformCatalog";

export const metadata: Metadata = buildPageMetadata({
  title: "Build & Code — Python, Web Development, Projects & Builder Resources",
  description:
    "Learn programming by building real digital projects. Explore Python with AI, JavaScript and Next.js engineering notes, starter utilities, and builder logs.",
  path: "/build-and-code",
});

export default function BuildAndCodePage() {
  const resources = getBuildAndCodeResources();

  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "Build & Code", url: "/build-and-code" },
    ],
    siteConfig.url
  );

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Build & Code — Design The Thought",
    description:
      "Programming tutorials, software project logs, starter boilerplates, and practical builder resources.",
    url: siteConfig.getCanonicalUrl("/build-and-code"),
    inLanguage: "en",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: resources.slice(0, 12).map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: siteConfig.getCanonicalUrl(item.href),
        name: item.title,
      })),
    },
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 transition-colors">
      <JsonLd data={[breadcrumbsSchema, collectionSchema]} />
      <Navbar />

      <main className="flex-1 w-full">
        {/* Centered Hero */}
        <PageHero
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Build & Code" },
          ]}
          badge={
            <>
              <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Software Craft &amp; Practical Learning</span>
            </>
          }
          title="Build &amp; Code:"
          titleAccent="turn ideas into working projects."
          subtitle="Practical programming guides, Python and JavaScript tutorials, Next.js build logs, and browser-based developer tools designed to help beginners and builders ship real projects."
          primaryCta={{
            label: "Start Python With AI Guide",
            href: "/articles/how-to-use-ai-to-learn-python",
            icon: <ArrowRight className="w-4 h-4" aria-hidden="true" />,
          }}
          secondaryCta={{
            label: "Open Developer Tools",
            href: "/developer-tools",
          }}
        >
          {/* Builder Journal Highlight Card */}
          <div className="max-w-3xl mx-auto p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left">
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-[11px] font-semibold text-[#2563EB] dark:text-blue-300 mb-2">
                Builder Journal &amp; Workflows
              </span>
              <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                Real Architecture Notes &amp; Build Logs
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Read first-hand notes on building Next.js apps, handling AI API latency, and debugging real workflows.
              </p>
            </div>
            <Link
              href="/my-journey"
              className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-800/70 font-heading text-xs font-semibold text-[#2563EB] dark:text-blue-300 hover:bg-blue-100/80 transition-colors"
            >
              <span>Read Build Logs</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </PageHero>

        {/* Interactive Explorer */}
        <section className="w-full bg-slate-50/70 dark:bg-slate-950/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
            <HubResourceExplorer
              items={resources}
              categories={BUILD_CODE_CATEGORIES}
              eyebrow="Filter by Stack or Track"
              heading="Programming Guides, Projects & Tools"
              searchPlaceholder="Search Python, Next.js, APIs, SQL, Git..."
            />
          </div>
        </section>

        {/* Connected Platform Sections */}
        <section className="w-full border-t border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link
              href="/developer-tools/generators"
              className="group p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 dtt-card"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200/70 dark:border-blue-800/70 flex items-center justify-center mb-4">
                <Terminal className="w-5 h-5 text-[#2563EB] dark:text-blue-400" aria-hidden="true" />
              </div>
              <span className="text-xs font-semibold text-[#2563EB] dark:text-blue-400 block mb-1.5">
                Starter Code Tools
              </span>
              <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-blue-400 mb-2 transition-colors">
                HTML, CSS &amp; JS Boilerplates
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Generate clean HTML5, CSS reset tokens, JavaScript modules, UUIDs, and `.env` templates directly in the browser.
              </p>
            </Link>

            <Link
              href="/tech-explained"
              className="group p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 dtt-card"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200/70 dark:border-blue-800/70 flex items-center justify-center mb-4">
                <Cpu className="w-5 h-5 text-[#2563EB] dark:text-blue-400" aria-hidden="true" />
              </div>
              <span className="text-xs font-semibold text-[#2563EB] dark:text-blue-400 block mb-1.5">
                Core Concepts
              </span>
              <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-blue-400 mb-2 transition-colors">
                Tech Explained
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Understand cloud servers, networking, LLMs, and security fundamentals behind modern applications.
              </p>
            </Link>

            <Link
              href="/design-studio"
              className="group p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 dtt-card"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200/70 dark:border-blue-800/70 flex items-center justify-center mb-4">
                <Palette className="w-5 h-5 text-[#2563EB] dark:text-blue-400" aria-hidden="true" />
              </div>
              <span className="text-xs font-semibold text-[#2563EB] dark:text-blue-400 block mb-1.5">
                Visual Systems
              </span>
              <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-blue-400 mb-2 transition-colors">
                Design Studio
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Pair code skills with UI hierarchy, WCAG color contrast tools, CSS layout generators, and responsive web design.
              </p>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
