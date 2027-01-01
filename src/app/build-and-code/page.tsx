import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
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
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#F4F9FD] dark:bg-[#0F1821] text-[#283D50] dark:text-[#EAF2F8] transition-colors">
      <JsonLd data={[breadcrumbsSchema, collectionSchema]} />
      <Navbar />

      <main className="flex-1 w-full">
        {/* Hero */}
        <section className="w-full bg-[#F4F9FD] dark:bg-[#0F1821] py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <nav
              className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-[#687A89] dark:text-[#9BB0C2] mb-5"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="hover:text-[#527D9D] transition-colors">
                Home
              </Link>
              <span className="text-[#A9CCE5]">/</span>
              <span className="text-[#283D50] dark:text-[#EAF2F8] font-bold">
                Build &amp; Code
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-8">
                <span className="inline-block font-mono text-[11px] uppercase tracking-[0.14em] font-semibold text-[#527D9D] dark:text-[#7DAAC9] mb-3.5">
                  Software Craft &amp; Practical Learning
                </span>
                <h1 className="font-heading text-4xl sm:text-5xl lg:text-[52px] font-extrabold tracking-[-0.025em] text-[#283D50] dark:text-[#EAF2F8] leading-[1.08] mb-5">
                  Build &amp; Code:
                  <span className="block text-[#527D9D] dark:text-[#7DAAC9]">
                    Turn Ideas Into Working Projects.
                  </span>
                </h1>
                <p className="text-base sm:text-[17px] text-[#687A89] dark:text-[#9BB0C2] leading-[1.72] max-w-2xl mb-7">
                  Practical programming guides, Python and JavaScript tutorials, Next.js build logs,
                  and browser-based developer tools designed to help beginners and builders ship real projects.
                </p>

                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/articles/how-to-use-ai-to-learn-python"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[6px] bg-[#283D50] dark:bg-[#527D9D] text-white font-heading text-xs uppercase tracking-[0.08em] font-bold hover:bg-[#527D9D] dark:hover:bg-[#7DAAC9] transition-colors"
                  >
                    <span>Start Python With AI Guide</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/developer-tools"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-[#283D50] dark:text-[#EAF2F8] font-heading text-xs uppercase tracking-[0.08em] font-bold hover:border-[#A9CCE5] hover:text-[#527D9D] transition-colors"
                  >
                    <span>Open Developer Tools</span>
                  </Link>
                </div>
              </div>

              <aside className="lg:col-span-4 rounded-[8px] bg-[#EAF3FA] dark:bg-[#13222F] border border-[#DCE8F1] dark:border-[#24384A] border-t-4 border-t-[#527D9D] p-6 space-y-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-[#527D9D] dark:text-[#7DAAC9] block">
                  Highlighted Track
                </span>
                <h2 className="font-heading text-lg font-bold text-[#283D50] dark:text-[#EAF2F8]">
                  Builder Journal &amp; Workflows
                </h2>
                <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] leading-relaxed">
                  Read first-hand notes on architecting Next.js apps, handling AI API latency, and debugging real projects in My Journey.
                </p>
                <Link
                  href="/my-journey"
                  className="inline-flex items-center gap-1.5 font-heading text-xs font-bold uppercase tracking-[0.08em] text-[#527D9D] dark:text-[#7DAAC9] hover:underline"
                >
                  <span>Read Build Logs</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </aside>
            </div>
          </div>
        </section>

        {/* Interactive Explorer */}
        <section className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#EAF3FA] dark:bg-[#13222F]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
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
        <section className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link
              href="/developer-tools/generators"
              className="group p-6 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] editorial-card"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#527D9D] dark:text-[#7DAAC9] font-semibold block mb-2">
                Starter Code Tools
              </span>
              <h2 className="font-heading text-lg font-bold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] mb-2">
                HTML, CSS &amp; JS Boilerplates
              </h2>
              <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] leading-relaxed">
                Generate clean HTML5, CSS reset tokens, JavaScript modules, UUIDs, and `.env` templates directly in the browser.
              </p>
            </Link>

            <Link
              href="/tech-explained"
              className="group p-6 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] editorial-card"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#527D9D] dark:text-[#7DAAC9] font-semibold block mb-2">
                Core Concepts
              </span>
              <h2 className="font-heading text-lg font-bold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] mb-2">
                Tech Explained
              </h2>
              <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] leading-relaxed">
                Understand cloud servers, networking, LLMs, and security fundamentals behind modern applications.
              </p>
            </Link>

            <Link
              href="/design-studio"
              className="group p-6 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] editorial-card"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#527D9D] dark:text-[#7DAAC9] font-semibold block mb-2">
                Visual Systems
              </span>
              <h2 className="font-heading text-lg font-bold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] mb-2">
                Design Studio
              </h2>
              <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] leading-relaxed">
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
