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
                Terms of Service
              </span>
            </nav>

            <span className="text-xs font-heading uppercase tracking-[0.12em] font-bold text-[#527D9D] dark:text-[#7DAAC9] mb-2 block">
              Legal &amp; Transparency
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-[#283D50] dark:text-[#EAF2F8] mb-3 leading-[1.12]">
              Terms of Use
            </h1>
            <p className="text-xs font-heading text-[#687A89] dark:text-[#9BB0C2]">
              Last Updated: December 2026 · Design The Thought Colophon
            </p>
          </div>
        </header>

        <section className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
          <div className="max-w-3xl mx-auto space-y-8 text-[#283D50]/90 dark:text-[#EAF2F8]/90">
            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-3">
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
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-3">
                2. Informational and Educational Purpose
              </h2>
              <p className="text-base leading-[1.72] mb-3">
                The technical and business content provided on this publication is for
                informational, creative, and educational purposes. While we review official
                documentation and update guides regularly, software, APIs, and pricing evolve
                rapidly.
              </p>
              <p className="text-base leading-[1.72]">
                We make no express warranties regarding third-party software uptime or commercial
                outcome. Readers should evaluate tools independently prior to production deployment.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-3">
                3. Modifications
              </h2>
              <p className="text-base leading-[1.72]">
                We reserve the right to revise these Terms of Use as our publication expands.
                Continued browsing of the website signifies your agreement to any published updates.
              </p>
            </div>

            <div className="pt-6 border-t border-[#DCE8F1] dark:border-[#24384A]">
              <p className="text-sm text-[#687A89] dark:text-[#9BB0C2]">
                Questions regarding these terms? Contact our desk through our{" "}
                <Link
                  href="/contact"
                  className="text-[#527D9D] dark:text-[#7DAAC9] font-medium underline underline-offset-2"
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
