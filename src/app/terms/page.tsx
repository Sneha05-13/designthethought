import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of Use for Design The Thought digital publication and related resources.",
  alternates: {
    canonical: `${siteConfig.url}/terms`,
  },
  openGraph: {
    title: `Terms of Use | ${siteConfig.name}`,
    description: "Terms of Use for Design The Thought digital publication and related resources.",
    url: `${siteConfig.url}/terms`,
    siteName: siteConfig.name,
    type: "website",
  },
};

export default function TermsOfUsePage() {
  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "Terms of Use", url: "/terms" },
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
              <span className="text-neutral-900 dark:text-neutral-100">Terms of Service</span>
            </nav>

            <span className="text-[11px] font-mono uppercase tracking-[0.2em] font-semibold text-neutral-500 dark:text-neutral-400 mb-2 block">
              Legal &amp; Transparency
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-neutral-950 dark:text-neutral-50 mb-3">
              Terms of Use
            </h1>
            <p className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
              Published: November 2026 • Design The Thought Colophon
            </p>
          </div>
        </header>

        <section className="py-12 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8 text-neutral-800 dark:text-neutral-200">
            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-neutral-950 dark:text-white mb-3">1. Intellectual Property &amp; Content Use</h2>
              <p className="text-base leading-relaxed font-normal mb-3 font-sans">
                All original articles, frameworks, software reviews, and essays published on Design The Thought and the AI Hub are protected under intellectual property and copyright laws.
              </p>
              <p className="text-base leading-relaxed font-normal font-sans">
                You may quote brief excerpts (up to 150 words) provided explicit attribution and an active link to the original article URL are provided. Full article scraping or mass unauthorized republishing is strictly prohibited.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-neutral-950 dark:text-white mb-3">2. Informational and Educational Purpose</h2>
              <p className="text-base leading-relaxed font-normal mb-3 font-sans">
                The technical and business content provided on this publication is for informational, creative, and educational purposes. While we rigorously test prompts, APIs, and workflows, software and technology evolve rapidly.
              </p>
              <p className="text-base leading-relaxed font-normal font-sans">
                We make no express warranties regarding third-party software uptime or commercial outcome. Readers should evaluate tools independently prior to production deployment.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-neutral-950 dark:text-white mb-3">3. Modifications</h2>
              <p className="text-base leading-relaxed font-normal font-sans">
                We reserve the right to revise these Terms of Use as our publication expands. Continued browsing of the website signifies your agreement to any published updates.
              </p>
            </div>

            <div className="pt-6 border-t border-neutral-200 dark:border-neutral-800">
              <p className="text-sm font-sans text-neutral-600 dark:text-neutral-400">
                Questions regarding these terms? Contact our desk through our{" "}
                <Link href="/contact" className="text-neutral-950 dark:text-white underline underline-offset-2 hover:text-neutral-600 dark:hover:text-neutral-400">
                  Contact Page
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
