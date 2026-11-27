import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Affiliate & Advertising Disclosure",
  description: "Affiliate and editorial independence disclosure for Design The Thought publication.",
  alternates: {
    canonical: `${siteConfig.url}/disclosure`,
  },
  openGraph: {
    title: `Affiliate & Advertising Disclosure | ${siteConfig.name}`,
    description: "Affiliate and editorial independence disclosure for Design The Thought publication.",
    url: `${siteConfig.url}/disclosure`,
    siteName: siteConfig.name,
    type: "website",
  },
};

export default function DisclosurePage() {
  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "Affiliate Disclosure", url: "/disclosure" },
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
              <span className="text-neutral-900 dark:text-neutral-100">Affiliate Disclosure</span>
            </nav>

            <span className="text-[11px] font-mono uppercase tracking-[0.2em] font-semibold text-neutral-500 dark:text-neutral-400 mb-2 block">
              Editorial Integrity &amp; Colophon
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-neutral-950 dark:text-neutral-50 mb-3">
              Affiliate &amp; Advertising Disclosure
            </h1>
            <p className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
              Published: November 2026 • Design The Thought Standards
            </p>
          </div>
        </header>

        <section className="py-12 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8 text-neutral-800 dark:text-neutral-200">
            <div className="p-5 bg-white dark:bg-[#0E111A] border-l-2 border-neutral-900 dark:border-white border-r border-t border-b border-neutral-200 dark:border-neutral-800">
              <h2 className="font-serif text-lg font-bold text-neutral-950 dark:text-white mb-2">Our Editorial Commitment</h2>
              <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed mb-0 font-sans">
                Editorial integrity is our primary foundation. We do not accept payment to artificially inflate a tool review, recommend an inferior software product, or bias our benchmarks. If a product has limitations or pricing traps, we highlight them clearly.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-neutral-950 dark:text-white mb-3">1. Affiliate Links and Commissions</h2>
              <p className="text-base leading-relaxed font-normal mb-3 font-sans">
                In compliance with Federal Trade Commission (FTC) guidelines and international advertising disclosure standards, please note that certain outbound links pointing to software products, services, or developer tools may be affiliate links.
              </p>
              <p className="text-base leading-relaxed font-normal font-sans">
                If you click an affiliate partner link and subsequently sign up or purchase a license, Design The Thought may earn a referral fee at zero additional cost to you. In many instances, partner links unlock special introductory trials or discounted pricing for our readers.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-neutral-950 dark:text-white mb-3">2. How We Evaluate Software</h2>
              <p className="text-base leading-relaxed font-normal mb-3 font-sans">
                Our inclusion criteria are governed strictly by practical utility and hands-on testing:
              </p>
              <ul className="list-none pl-0 space-y-2.5 text-sm leading-relaxed font-sans">
                <li className="flex items-start gap-2.5">
                  <span className="text-neutral-400 font-mono text-xs mt-1">—</span>
                  <span>Demonstrated daily reliability in actual development or design workflows.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-neutral-400 font-mono text-xs mt-1">—</span>
                  <span>Transparent pricing models without deceptive subscription retention tricks.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-neutral-400 font-mono text-xs mt-1">—</span>
                  <span>Genuine speed or creative quality enhancements over standard alternatives.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-neutral-400 font-mono text-xs mt-1">—</span>
                  <span>Ethical data security practices and respect for user creative ownership.</span>
                </li>
              </ul>
              <p className="text-base leading-relaxed font-normal mt-3 font-sans">
                Whether a company maintains an affiliate program or not has no bearing on our editorial scores. Many of our highest-rated tools have no partner program whatsoever.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-neutral-950 dark:text-white mb-3">3. Advertising Placements</h2>
              <p className="text-base leading-relaxed font-normal font-sans">
                All advertising slots on Design The Thought are clearly demarcated with &ldquo;Advertisement&rdquo; or &ldquo;Sponsored&rdquo; identifiers. We do not engage in deceptive native advertising or unlabelled promotional placements.
              </p>
            </div>

            <div className="pt-6 border-t border-neutral-200 dark:border-neutral-800">
              <p className="text-sm font-sans text-neutral-600 dark:text-neutral-400">
                Questions regarding our disclosure policies? Reach out through our{" "}
                <Link href="/contact" className="text-neutral-950 dark:text-white underline underline-offset-2 hover:text-neutral-600 dark:hover:text-neutral-400">
                  Editorial Contact Page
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
