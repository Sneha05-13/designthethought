import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Cpu, Zap, ArrowRight, Wrench } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/common/PageHero";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import DeveloperToolkitExplorer from "@/components/developer-tools/DeveloperToolkitExplorer";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = buildPageMetadata({
  title: "Developer Toolkit — 31 Free Browser Tools",
  description:
    "Run 31 free browser-based developer tools locally across JSON & Data, Frontend & CSS, Database & SQL, Git & DevOps, and Developer Generators.",
  path: "/developer-tools",
  type: "website",
});

const toolkitFaqs = [
  {
    question: "Do any Developer Toolkit tools send my data to a server?",
    answer:
      "No. Every parser, validator, formatter, tree viewer, and CSV converter runs purely in JavaScript inside your browser tab. Your payloads are never transmitted over the network or written to cookies or localStorage.",
  },
  {
    question: "Are accounts, logins, or usage limits required?",
    answer:
      "No account or sign-in is required. You can open any tool, paste data, run transformations, and copy or download output immediately.",
  },
  {
    question: "Which tool categories are included in Developer Toolkit?",
    answer:
      "The toolkit includes five active categories totaling 31 browser-based tools: JSON & Data (7 tools), Frontend & CSS (6 tools), Database & SQL (6 tools), Git & DevOps (6 tools), and Developer Generators (6 tools).",
  },
  {
    question: "Can I use sensitive API responses or internal config files safely?",
    answer:
      "Because all parsing happens offline in client-side memory after the page loads, nothing leaves your machine. As with any browser session, clear or close the tab when working on shared computers.",
  },
];

export default function DeveloperToolkitPage() {
  const canonicalUrl = siteConfig.getCanonicalUrl("/developer-tools");

  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "Developer Toolkit", url: "/developer-tools" },
    ],
    siteConfig.url
  );

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Developer Toolkit",
    description:
      "Simple, fast, and privacy-first developer utilities running locally in your browser.",
    url: canonicalUrl,
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 transition-colors">
      <JsonLd data={[breadcrumbsSchema, collectionSchema]} />
      <Navbar />

      <main className="flex-1 w-full">
        {/* Centered SaaS Product Hero */}
        <PageHero
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Free Developer Tools" },
          ]}
          badge={
            <>
              <Wrench className="w-3.5 h-3.5" aria-hidden="true" />
              <span>31 Privacy-First Browser Utilities</span>
            </>
          }
          title="Free"
          titleAccent="Developer Tools."
          subtitle="Fast, browser-based utilities across code formatting, CSS & color design, SQL & JSON data workflows, Git & DevOps helpers, and starter code generators."
        />

        {/* Interactive Explorer */}
        <section className="w-full bg-white dark:bg-slate-950 py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <DeveloperToolkitExplorer />
          </div>
        </section>

        {/* Why Use These Tools & Privacy-First Architecture */}
        <section className="w-full border-t border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 py-14 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400 block mb-2">
                  Built for Everyday Speed
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-5">
                  Why Use These Developer Tools?
                </h2>

                <div className="space-y-4">
                  <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-start gap-3.5 shadow-2xs">
                    <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/60 flex items-center justify-center shrink-0">
                      <Zap className="w-4 h-4 text-[#2563EB] dark:text-blue-400" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-bold text-slate-900 dark:text-white mb-1">
                        Instant Execution Without Clutter
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        Open a tool, paste your payload, and inspect clean output with zero sign-up prompts, artificial delays, or bloated sidebars getting in the way.
                      </p>
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-start gap-3.5 shadow-2xs">
                    <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/60 flex items-center justify-center shrink-0">
                      <Cpu className="w-4 h-4 text-[#2563EB] dark:text-blue-400" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-bold text-slate-900 dark:text-white mb-1">
                        Strict Spec Compliance
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        JSON checks enforce strict RFC 8259 syntax with exact line/column reporting, while CSV converters parse and escape quoted commas, doubled quotes, and multiline cells per RFC 4180.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400 block mb-2">
                  Client-Side Architecture
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-5">
                  Privacy-First Local Processing
                </h2>

                <div className="p-6 sm:p-7 rounded-2xl border border-blue-200/80 dark:border-blue-900/60 bg-blue-50/50 dark:bg-blue-950/25 space-y-4">
                  <div className="flex items-center gap-2.5 text-slate-900 dark:text-white">
                    <ShieldCheck className="w-5 h-5 text-[#2563EB] dark:text-blue-400" aria-hidden="true" />
                    <span className="font-heading text-base font-bold">
                      Zero Server Uploads · Zero Input Storage
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    Every utility in Developer Toolkit executes strictly inside your local browser runtime. When you format JSON, inspect nested trees, or export CSV files, no text is posted to any backend, analytics endpoint, database, cookie, or localStorage key.
                  </p>
                  <div className="pt-3 border-t border-blue-200/60 dark:border-blue-900/50 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <Link
                      href="/tech-articles"
                      className="font-heading font-semibold text-[#2563EB] dark:text-blue-400 hover:underline inline-flex items-center gap-1"
                    >
                      <span>Explore Tech Articles</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/privacy"
                      className="font-heading font-semibold text-slate-600 dark:text-slate-400 hover:underline"
                    >
                      Privacy Policy
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section className="w-full border-t border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-950 py-14 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400 block mb-1.5">
              Toolkit Notes
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-8">
              Frequently Asked Questions
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {toolkitFaqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900"
                >
                  <h3 className="font-heading text-base font-bold text-slate-900 dark:text-white mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
