import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = buildPageMetadata({
  title: "Editorial & Advertising Disclosure",
  description:
    "Editorial independence, outbound links, and advertising disclosure for Design The Thought.",
  path: "/disclosure",
});

export default function DisclosurePage() {
  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "Editorial & Advertising Disclosure", url: "/disclosure" },
    ],
    siteConfig.url
  );

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#F4F9FD] dark:bg-[#0F1821] text-[#283D50] dark:text-[#EAF2F8] transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />

      <main className="flex-1 w-full">
        <header className="w-full bg-[#F4F9FD] dark:bg-[#0F1821] px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
          <div className="max-w-3xl mx-auto">
            <nav
              className="flex items-center gap-2 text-xs font-heading tracking-[0.08em] uppercase text-[#687A89] dark:text-[#9BB0C2] mb-5"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="hover:text-[#527D9D] transition-colors">
                Home
              </Link>
              <span className="text-[#A9CCE5] dark:text-[#2B354C]">/</span>
              <span className="text-[#283D50] dark:text-[#EAF2F8] font-semibold">
                Editorial &amp; Advertising Disclosure
              </span>
            </nav>

            <span className="text-xs font-heading uppercase tracking-[0.12em] font-bold text-[#527D9D] dark:text-[#7DAAC9] mb-2 block">
              Editorial Integrity &amp; Colophon
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-[#283D50] dark:text-[#EAF2F8] mb-3 leading-[1.12]">
              Editorial &amp; Advertising Disclosure
            </h1>
            <p className="text-xs font-heading text-[#687A89] dark:text-[#9BB0C2]">
              Last Updated: December 2026 · Design The Thought Standards
            </p>
          </div>
        </header>

        <section className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
          <div className="max-w-3xl mx-auto space-y-8 text-[#283D50]/90 dark:text-[#EAF2F8]/90">
            <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#15212C] border-l-4 border-l-[#527D9D] border border-[#DCE8F1] dark:border-[#24384A]">
              <h2 className="font-heading text-lg font-bold text-[#283D50] dark:text-[#EAF2F8] mb-2">
                Our Editorial Commitment
              </h2>
              <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] leading-relaxed mb-0">
                Editorial integrity is our primary foundation. We do not accept payment to
                artificially inflate a tool review, recommend an inferior software product, or bias
                our benchmarks. If a product has limitations or pricing traps, we highlight them
                clearly.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-3">
                1. Outbound Links &amp; Affiliate Status
              </h2>
              <p className="text-base leading-[1.72] mb-3">
                Design The Thought does <strong>not currently use affiliate partner links</strong>,
                paid referral tracking URLs, or commission links in published articles, tool
                directories, or study guides. All outbound tool and documentation links go directly
                to official product websites for reader convenience.
              </p>
              <p className="text-base leading-[1.72]">
                If any affiliate partner links are introduced in the future, they will follow
                Federal Trade Commission (FTC) and international disclosure rules and be clearly
                disclosed on the specific pages where those links appear.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-3">
                2. How Tools Are Evaluated
              </h2>
              <p className="text-base leading-[1.72] mb-3">
                Inclusion in the AI Hub directory focuses on documented utility, clarity, and
                transparent trade-offs:
              </p>
              <ul className="list-none pl-0 space-y-2.5 text-sm leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <span className="text-[#527D9D] font-bold mt-0.5">—</span>
                  <span>Clear practical utility for everyday writing, design, study, or software workflows.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#527D9D] font-bold mt-0.5">—</span>
                  <span>
                    Transparent pricing structures and free-tier boundaries based on official documentation.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#527D9D] font-bold mt-0.5">—</span>
                  <span>Honest coverage of limitations alongside strengths compared with common alternatives.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#527D9D] font-bold mt-0.5">—</span>
                  <span>Clear privacy and data-handling policies respected across published summaries.</span>
                </li>
              </ul>
              <p className="text-base leading-[1.72] mt-3">
                We do not accept payment to include tools or adjust editorial commentary. Tools are
                selected based on relevance to everyday software, design, and learning workflows.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-3">
                3. Advertising Placements
              </h2>
              <p className="text-base leading-[1.72]">
                Display advertising (such as Google AdSense) is not currently active on Design The
                Thought. Any future advertising units or sponsored placements will be clearly
                labeled with &ldquo;Advertisement&rdquo; or &ldquo;Sponsored&rdquo; identifiers and
                kept separate from independent editorial judgment.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-3">
                4. Browser Utilities &amp; Remote Services Transparency
              </h2>
              <p className="text-base leading-[1.72]">
                All utilities inside Developer Toolkit operate free of charge without account walls
                or paid tool placements. Separately, remote design and web development projects shown
                on our{" "}
                <Link
                  href="/services"
                  className="text-[#527D9D] dark:text-[#7DAAC9] font-medium underline underline-offset-2"
                >
                  Services page
                </Link>{" "}
                distinguish personal builds and internal design concepts transparently—client case
                studies are never fabricated or published without permission.
              </p>
            </div>

            <div className="pt-6 border-t border-[#DCE8F1] dark:border-[#24384A]">
              <p className="text-sm text-[#687A89] dark:text-[#9BB0C2]">
                Questions regarding our disclosure policies? Reach out through our{" "}
                <Link
                  href="/contact"
                  className="text-[#527D9D] dark:text-[#7DAAC9] font-medium underline underline-offset-2"
                >
                  Editorial Contact Page
                </Link>
                .
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
