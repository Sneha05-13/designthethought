import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Use",
  description: "Terms of Use for Design The Thought digital publication and related resources.",
  path: "/terms",
});

export default function TermsOfUsePage() {
  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "Terms of Use", url: "/terms" },
      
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
                Terms of Service
              </span>
            </nav>

            <span className="text-xs font-heading uppercase tracking-[0.12em] font-bold text-[#2B4EFF] dark:text-[#5D7BFF] mb-2 block">
              Legal &amp; Transparency
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-[#172033] dark:text-[#F5F6FA] mb-3 leading-[1.12]">
              Terms of Use
            </h1>
            <p className="text-xs font-heading text-[#535E75] dark:text-[#9BA6BE]">
              Published: November 2026 · Design The Thought Colophon
            </p>
          </div>
        </header>

        <section className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#F5F7FB] dark:bg-[#131826] px-6 sm:px-10 lg:px-12 py-10 sm:py-12 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)]">
          <div className="max-w-3xl mx-auto space-y-8 text-[#172033]/90 dark:text-[#F5F6FA]/90">
            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#161822] dark:text-[#F5F6FA] mb-3">
                1. Intellectual Property &amp; Content Use
              </h2>
              <p className="text-base leading-[1.72] mb-3">
                All original articles, frameworks, software reviews, and essays published on Design
                The Thought and the AI Hub are protected under intellectual property and copyright
                laws.
              </p>
              <p className="text-base leading-[1.72]">
                You may quote brief excerpts (up to 150 words) provided explicit attribution and an
                active link to the original article URL are provided. Full article scraping or mass
                unauthorized republishing is strictly prohibited.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#161822] dark:text-[#F5F6FA] mb-3">
                2. Informational and Educational Purpose
              </h2>
              <p className="text-base leading-[1.72] mb-3">
                The technical and business content provided on this publication is for
                informational, creative, and educational purposes. While we rigorously test prompts,
                APIs, and workflows, software and technology evolve rapidly.
              </p>
              <p className="text-base leading-[1.72]">
                We make no express warranties regarding third-party software uptime or commercial
                outcome. Readers should evaluate tools independently prior to production deployment.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#161822] dark:text-[#F5F6FA] mb-3">
                3. Modifications
              </h2>
              <p className="text-base leading-[1.72]">
                We reserve the right to revise these Terms of Use as our publication expands.
                Continued browsing of the website signifies your agreement to any published updates.
              </p>
            </div>

            <div className="pt-6 border-t border-[#DFE3EE] dark:border-[#252A3B]">
              <p className="text-sm text-[#5E6270] dark:text-[#9BA1B4]">
                Questions regarding these terms? Contact our desk through our{" "}
                <Link
                  href="/contact"
                  className="text-[#2B4EFF] dark:text-[#5D7BFF] font-medium underline underline-offset-2"
                >
                  Contact Page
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
