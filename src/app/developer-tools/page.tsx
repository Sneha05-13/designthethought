import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Cpu, Zap, ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import DeveloperToolkitExplorer from "@/components/developer-tools/DeveloperToolkitExplorer";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = buildPageMetadata({
  title: "Developer Toolkit — Free Browser-Based JSON & CSV Utilities",
  description:
    "Simple, fast, and free developer utilities running locally in your browser: JSON Formatter, Validator, Minifier, Tree Viewer, JSON to CSV, and CSV to JSON.",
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
    question: "Which categories are available right now vs. planned next?",
    answer:
      "Phase 1 includes the JSON & Data suite (JSON Formatter, JSON Validator, JSON Minifier, JSON Viewer, JSON to CSV, CSV to JSON, and Mock JSON Generator). Text Utilities, Encoders & Decoders, HTML & CSS, and Developer Generators are planned for upcoming phases.",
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
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#F4F9FD] dark:bg-[#0F1821] text-[#283D50] dark:text-[#EAF2F8] transition-colors">
      <JsonLd data={[breadcrumbsSchema, collectionSchema]} />
      <Navbar />

      <main className="flex-1 w-full">
        {/* Hero Section */}
        <section className="w-full bg-[#F4F9FD] dark:bg-[#0F1821] py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[4px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#E5F1FA] dark:bg-[#172837] text-[#527D9D] dark:text-[#7DAAC9] text-[11px] font-mono uppercase tracking-[0.1em] font-semibold mb-4">
                <span>Design The Thought · Phase 1</span>
              </div>

              <h1 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-[#283D50] dark:text-[#EAF2F8] leading-[1.12] mb-4">
                Developer Toolkit
              </h1>
              <p className="text-lg sm:text-xl text-[#687A89] dark:text-[#9BB0C2] leading-relaxed">
                Simple, fast and free tools for everyday development. Clean formatting, strict syntax validation, tree inspection, and CSV conversion directly inside your browser.
              </p>
            </div>

            <DeveloperToolkitExplorer />
          </div>
        </section>

        {/* Why Use These Tools & Privacy-First Architecture */}
        <section className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] py-14 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#527D9D] dark:text-[#7DAAC9] font-semibold block mb-2">
                  Built for Everyday Speed
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-5">
                  Why Use These Developer Tools?
                </h2>

                <div className="space-y-4">
                  <div className="p-5 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] flex items-start gap-3.5">
                    <Zap className="w-5 h-5 text-[#527D9D] dark:text-[#7DAAC9] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="font-heading text-base font-bold text-[#283D50] dark:text-[#EAF2F8] mb-1">
                        Instant Execution Without Clutter
                      </h3>
                      <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] leading-relaxed">
                        Open a tool, paste your payload, and inspect clean output with zero sign-up prompts, artificial delays, or bloated sidebars getting in the way.
                      </p>
                    </div>
                  </div>

                  <div className="p-5 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] flex items-start gap-3.5">
                    <Cpu className="w-5 h-5 text-[#527D9D] dark:text-[#7DAAC9] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="font-heading text-base font-bold text-[#283D50] dark:text-[#EAF2F8] mb-1">
                        Strict Spec Compliance
                      </h3>
                      <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] leading-relaxed">
                        JSON checks enforce strict RFC 8259 syntax with exact line/column reporting, while CSV converters parse and escape quoted commas, doubled quotes, and multiline cells per RFC 4180.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#527D9D] dark:text-[#7DAAC9] font-semibold block mb-2">
                  Client-Side Architecture
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-5">
                  Privacy-First Local Processing
                </h2>

                <div className="p-6 rounded-[8px] border border-[#A9CCE5] dark:border-[#3E6482] bg-[#EAF3FA] dark:bg-[#13222F] space-y-4">
                  <div className="flex items-center gap-2.5 text-[#283D50] dark:text-[#EAF2F8]">
                    <ShieldCheck className="w-5 h-5 text-[#527D9D] dark:text-[#7DAAC9]" aria-hidden="true" />
                    <span className="font-heading text-base font-bold">
                      Zero Server Uploads · Zero Input Storage
                    </span>
                  </div>
                  <p className="text-sm text-[#283D50]/90 dark:text-[#EAF2F8]/90 leading-relaxed">
                    Every utility in Developer Toolkit executes strictly inside your local browser runtime. When you format JSON, inspect nested trees, or export CSV files, no text is posted to any backend, analytics endpoint, database, cookie, or localStorage key.
                  </p>
                  <div className="pt-2 border-t border-[#DCE8F1] dark:border-[#24384A] flex flex-wrap items-center justify-between gap-3 text-xs">
                    <Link
                      href="/learn"
                      className="font-heading font-semibold text-[#527D9D] dark:text-[#7DAAC9] hover:text-[#283D50] dark:hover:text-[#EAF2F8] inline-flex items-center gap-1"
                    >
                      <span>Explore Computer Science Study Library</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/privacy"
                      className="font-heading font-semibold text-[#687A89] dark:text-[#9BB0C2] hover:underline"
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
        <section className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] py-14">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#527D9D] dark:text-[#7DAAC9] font-semibold block mb-1.5">
              Toolkit Notes
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-8">
              Frequently Asked Questions
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {toolkitFaqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C]"
                >
                  <h3 className="font-heading text-base font-bold text-[#283D50] dark:text-[#EAF2F8] mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] leading-relaxed">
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
