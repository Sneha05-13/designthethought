import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy Policy for Design The Thought. Transparent details on data handling, cookies, and analytics.",
  path: "/privacy",
});

export default function PrivacyPolicyPage() {
  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "Privacy Policy", url: "/privacy" },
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
                Privacy Policy
              </span>
            </nav>

            <span className="text-xs font-heading uppercase tracking-[0.12em] font-bold text-[#527D9D] dark:text-[#7DAAC9] mb-2 block">
              Legal &amp; Transparency
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-[#283D50] dark:text-[#EAF2F8] mb-3 leading-[1.12]">
              Privacy Policy
            </h1>
            <p className="text-xs font-heading text-[#687A89] dark:text-[#9BB0C2]">
              Published: November 2026 · Design The Thought Colophon
            </p>
          </div>
        </header>

        <section className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
          <div className="max-w-3xl mx-auto space-y-8 text-[#283D50]/90 dark:text-[#EAF2F8]/90">
            <div className="p-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#15212C] border-l-4 border-l-[#527D9D] border border-[#DCE8F1] dark:border-[#24384A] text-xs font-heading leading-relaxed">
              <strong>Notice:</strong> This privacy disclosure outlines our transparent data
              stewardship principles across Design The Thought and the integrated AI Hub directory.
            </div>

            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-3">
                1. Information We Collect
              </h2>
              <p className="text-base leading-[1.72] mb-3">
                Design The Thought operates as an independent technical and creative publication. We
                collect minimal personal data:
              </p>
              <ul className="list-none pl-0 space-y-2.5 text-sm leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <span className="text-[#527D9D] font-bold mt-0.5">—</span>
                  <span>
                    <strong>Newsletter Subscriptions:</strong> When you voluntarily join our weekly
                    editorial briefing, we store your email address solely to deliver requested
                    dispatches. You may unsubscribe anytime with one click.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#527D9D] font-bold mt-0.5">—</span>
                  <span>
                    <strong>Aggregated Analytics:</strong> We employ privacy-first analytics to
                    measure readership volume, referring sites, and aggregate search terms without
                    intrusive cross-device tracking or identity fingerprinting.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#527D9D] font-bold mt-0.5">—</span>
                  <span>
                    <strong>Reader Preferences:</strong> When you toggle dark or light mode, your
                    preference is preserved locally in browser storage (
                    <code className="text-xs font-mono">tdt_theme</code>).
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-3">
                2. How We Use Information
              </h2>
              <p className="text-base leading-[1.72]">
                Any information collected is used exclusively to publish and refine Design The
                Thought, maintain publication stability, and transmit requested editorial dispatches.
                We never sell, lease, or monetize personal reader data.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-3">
                3. Affiliate and Partner Links
              </h2>
              <p className="text-base leading-[1.72] mb-3">
                Certain tool analyses and software reviews link to external partner websites. Please
                consult our full{" "}
                <Link
                  href="/disclosure"
                  className="text-[#527D9D] dark:text-[#7DAAC9] font-medium underline underline-offset-2"
                >
                  Affiliate &amp; Advertising Disclosure
                </Link>{" "}
                for complete clarity regarding referral compensation.
              </p>
            </div>

            <div className="pt-6 border-t border-[#DCE8F1] dark:border-[#24384A]">
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-3">
                4. Correspondence
              </h2>
              <p className="text-base leading-[1.72]">
                For questions regarding data stewardship or privacy policies, contact our desk
                through the{" "}
                <Link
                  href="/contact"
                  className="text-[#527D9D] dark:text-[#7DAAC9] font-medium underline underline-offset-2"
                >
                  Editorial Contact Desk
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
