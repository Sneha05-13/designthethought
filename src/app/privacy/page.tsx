import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Design The Thought. Transparent details on data handling, cookies, and analytics.",
  alternates: {
    canonical: `${siteConfig.url}/privacy`,
  },
  openGraph: {
    title: `Privacy Policy | ${siteConfig.name}`,
    description: "Privacy Policy for Design The Thought. Transparent details on data handling, cookies, and analytics.",
    url: `${siteConfig.url}/privacy`,
    siteName: siteConfig.name,
    type: "website",
  },
};

export default function PrivacyPolicyPage() {
  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "Privacy Policy", url: "/privacy" },
    ],
    siteConfig.url
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] dark:bg-[#0B0D13] text-neutral-900 dark:text-neutral-100 transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />

      <main className="flex-1">
        <header className="pt-12 pb-10 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0E111A] transition-colors">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-neutral-500 dark:text-neutral-400 mb-5" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-neutral-900 dark:hover:text-white transition-colors">Dispatch</Link>
              <span className="text-neutral-300 dark:text-neutral-700">/</span>
              <span className="text-neutral-900 dark:text-neutral-100">Privacy Policy</span>
            </nav>

            <span className="text-[11px] font-mono uppercase tracking-[0.2em] font-semibold text-neutral-500 dark:text-neutral-400 mb-2 block">
              Legal &amp; Transparency
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-neutral-950 dark:text-neutral-50 mb-3">
              Privacy Policy
            </h1>
            <p className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
              Published: November 2026 • Design The Thought Colophon
            </p>
          </div>
        </header>

        <section className="py-12 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8 text-neutral-800 dark:text-neutral-200">
            <div className="p-4 bg-white dark:bg-[#0E111A] border-l-2 border-neutral-900 dark:border-white border-r border-t border-b border-neutral-200 dark:border-neutral-800 text-xs font-mono leading-relaxed">
              <strong>Notice:</strong> This privacy disclosure outlines our transparent data stewardship principles across Design The Thought and the integrated AI Hub directory.
            </div>

            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-neutral-950 dark:text-white mb-3">1. Information We Collect</h2>
              <p className="text-base leading-relaxed font-normal mb-3 font-sans">
                Design The Thought operates as an independent technical and venture publication. We collect minimal personal data:
              </p>
              <ul className="list-none pl-0 space-y-2.5 text-sm leading-relaxed font-sans">
                <li className="flex items-start gap-2.5">
                  <span className="text-neutral-400 font-mono text-xs mt-1">—</span>
                  <span><strong>Newsletter Subscriptions:</strong> When you voluntarily join our weekly editorial briefing, we store your email address solely to deliver requested dispatches. You may unsubscribe anytime with one click.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-neutral-400 font-mono text-xs mt-1">—</span>
                  <span><strong>Aggregated Analytics:</strong> We employ privacy-first analytics to measure readership volume, referring sites, and aggregate search terms without intrusive cross-device tracking or identity fingerprinting.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-neutral-400 font-mono text-xs mt-1">—</span>
                  <span><strong>Reader Preferences:</strong> When you toggle dark or light mode, your preference is preserved locally in browser storage (<code className="text-xs font-mono">tdt_theme</code>).</span>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-neutral-950 dark:text-white mb-3">2. How We Use Information</h2>
              <p className="text-base leading-relaxed font-normal font-sans">
                Any information collected is used exclusively to publish and refine Design The Thought, maintain publication stability, and transmit requested editorial dispatches. We never sell, lease, or monetize personal reader data.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-neutral-950 dark:text-white mb-3">3. Affiliate and Partner Links</h2>
              <p className="text-base leading-relaxed font-normal mb-3 font-sans">
                Certain tool analyses and software reviews link to external partner websites. Please consult our full{" "}
                <Link href="/disclosure" className="text-neutral-950 dark:text-white underline underline-offset-2 hover:text-neutral-600 dark:hover:text-neutral-400">
                  Affiliate &amp; Advertising Disclosure
                </Link>{" "}
                for complete clarity regarding referral compensation.
              </p>
            </div>

            <div className="pt-6 border-t border-neutral-200 dark:border-neutral-800">
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-neutral-950 dark:text-white mb-3">4. Correspondence</h2>
              <p className="text-base leading-relaxed font-normal font-sans">
                For questions regarding data stewardship or privacy policies, contact our desk through the{" "}
                <Link href="/contact" className="text-neutral-950 dark:text-white underline underline-offset-2 hover:text-neutral-600 dark:hover:text-neutral-400">
                  Editorial Contact Desk
                </Link>.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
