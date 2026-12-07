import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = buildPageMetadata({
  title: "Affiliate & Advertising Disclosure",
  description:
    "Affiliate and editorial independence disclosure for Design The Thought publication.",
  path: "/disclosure",
});

export default function DisclosurePage() {
  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "Affiliate Disclosure", url: "/disclosure" },
    ],
    siteConfig.url
  );

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#EAECF5] dark:bg-[#090C12] text-[#172033] dark:text-[#F5F6FA] transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />

      <main className="flex-1 w-full px-3 sm:px-6 lg:px-8 pt-4 pb-8 space-y-8">
        <header className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[34px] border border-[#BDC7D8] dark:border-[#242C40] bg-[#D4DBE6] dark:bg-[#111622] px-6 sm:px-10 lg:px-12 py-10 sm:py-14 shadow-[0_18px_50px_-24px_rgba(22,30,52,0.14)]">
          <div className="max-w-3xl mx-auto">
            <nav
              className="flex items-center gap-2 text-xs font-heading tracking-[0.08em] uppercase text-[#4C566E] dark:text-[#9BA6BE] mb-5"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="hover:text-[#2B4EFF] transition-colors">
                Home
              </Link>
              <span className="text-[#AEB8CB] dark:text-[#2B354C]">/</span>
              <span className="text-[#172033] dark:text-[#F5F6FA] font-semibold">
                Affiliate Disclosure
              </span>
            </nav>

            <span className="text-xs font-heading uppercase tracking-[0.12em] font-bold text-[#2B4EFF] dark:text-[#5D7BFF] mb-2 block">
              Editorial Integrity &amp; Colophon
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-[#172033] dark:text-[#F5F6FA] mb-3 leading-[1.12]">
              Affiliate &amp; Advertising Disclosure
            </h1>
            <p className="text-xs font-heading text-[#535E75] dark:text-[#9BA6BE]">
              Published: November 2026 · Design The Thought Standards
            </p>
          </div>
        </header>

        <section className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#F5F7FB] dark:bg-[#131826] px-6 sm:px-10 lg:px-12 py-10 sm:py-12 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)]">
          <div className="max-w-3xl mx-auto space-y-8 text-[#172033]/90 dark:text-[#F5F6FA]/90">
            <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#151822] border-l-4 border-l-[#2B4EFF] border border-[#DFE3EE] dark:border-[#252A3B]">
              <h2 className="font-heading text-lg font-bold text-[#161822] dark:text-[#F5F6FA] mb-2">
                Our Editorial Commitment
              </h2>
              <p className="text-sm text-[#5E6270] dark:text-[#9BA1B4] leading-relaxed mb-0">
                Editorial integrity is our primary foundation. We do not accept payment to
                artificially inflate a tool review, recommend an inferior software product, or bias
                our benchmarks. If a product has limitations or pricing traps, we highlight them
                clearly.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#161822] dark:text-[#F5F6FA] mb-3">
                1. Affiliate Links and Commissions
              </h2>
              <p className="text-base leading-[1.72] mb-3">
                In compliance with Federal Trade Commission (FTC) guidelines and international
                advertising disclosure standards, please note that certain outbound links pointing
                to software products, services, or developer tools may be affiliate links.
              </p>
              <p className="text-base leading-[1.72]">
                If you click an affiliate partner link and subsequently sign up or purchase a
                license, Design The Thought may earn a referral fee at zero additional cost to you.
                In many instances, partner links unlock special introductory trials or discounted
                pricing for our readers.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#161822] dark:text-[#F5F6FA] mb-3">
                2. How We Evaluate Software
              </h2>
              <p className="text-base leading-[1.72] mb-3">
                Our inclusion criteria are governed strictly by practical utility and hands-on
                testing:
              </p>
              <ul className="list-none pl-0 space-y-2.5 text-sm leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <span className="text-[#2B4EFF] font-bold mt-0.5">—</span>
                  <span>Demonstrated daily reliability in actual development or design workflows.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#2B4EFF] font-bold mt-0.5">—</span>
                  <span>
                    Transparent pricing models without deceptive subscription retention tricks.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#2B4EFF] font-bold mt-0.5">—</span>
                  <span>Genuine speed or creative quality enhancements over standard alternatives.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#2B4EFF] font-bold mt-0.5">—</span>
                  <span>Ethical data security practices and respect for user creative ownership.</span>
                </li>
              </ul>
              <p className="text-base leading-[1.72] mt-3">
                Whether a company maintains an affiliate program or not has no bearing on our
                editorial scores. Many of our highest-rated tools have no partner program whatsoever.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#161822] dark:text-[#F5F6FA] mb-3">
                3. Advertising Placements
              </h2>
              <p className="text-base leading-[1.72]">
                All advertising slots on Design The Thought are clearly demarcated with
                &ldquo;Advertisement&rdquo; or &ldquo;Sponsored&rdquo; identifiers. We do not engage
                in deceptive native advertising or unlabelled promotional placements.
              </p>
            </div>

            <div className="pt-6 border-t border-[#DFE3EE] dark:border-[#252A3B]">
              <p className="text-sm text-[#5E6270] dark:text-[#9BA1B4]">
                Questions regarding our disclosure policies? Reach out through our{" "}
                <Link
                  href="/contact"
                  className="text-[#2B4EFF] dark:text-[#5D7BFF] font-medium underline underline-offset-2"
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
