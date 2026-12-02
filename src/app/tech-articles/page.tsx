import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import TechTopicsCatalog from "@/components/tech/TechTopicsCatalog";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { allSubjects } from "@/data/learn";
import { editorialArticles } from "@/data/editorialArticles";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Tech Articles — Programming, Systems, Cloud, Security & Emerging Tech",
  description:
    "Clear, detailed guides across Web Development, Programming, Cloud Computing, Machine Learning, Cybersecurity, DBMS, Operating Systems, Networks, Algorithms, and Emerging Technology.",
  alternates: {
    canonical: `${siteConfig.url}/tech-articles`,
  },
  openGraph: {
    title: `Tech Articles | ${siteConfig.name}`,
    description:
      "Clear, detailed guides across Web Development, Programming, Cloud Computing, Machine Learning, Cybersecurity, DBMS, Operating Systems, Networks, Algorithms, and Emerging Technology.",
    url: `${siteConfig.url}/tech-articles`,
    siteName: siteConfig.name,
    type: "website",
  },
};

export default function TechArticlesPage() {
  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "Tech Articles", url: "/tech-articles" },
    ],
    siteConfig.url
  );

  const technicalEssays = editorialArticles
    .filter((a) => a.categorySlug === "ai-tech")
    .slice(0, 9);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F3] dark:bg-[#141412] text-[#252522] dark:text-[#F2EFE9] transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />

      <main className="flex-1">
        {/* Header */}
        <section className="pt-12 sm:pt-16 pb-12 border-b border-[#E7E3DB] dark:border-[#2B2924] bg-[#FFFFFF] dark:bg-[#1B1A17]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <p className="font-heading text-xs uppercase tracking-[0.1em] text-[#C87550] font-medium mb-3">
                  Technology Publication
                </p>
                <h1 className="font-heading text-4xl sm:text-5xl lg:text-[54px] font-medium tracking-tight text-[#252522] dark:text-[#F2EFE9] leading-[1.12] mb-5">
                  Engineering, Systems &amp; Modern Technology
                </h1>
                <p className="text-base sm:text-lg text-[#77746D] dark:text-[#A6A299] leading-relaxed max-w-2xl mb-6">
                  In-depth technical reading written in simple, direct English. Explore multi-chapter computer science guides alongside practical essays on emerging technology.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/learn"
                    className="px-4 py-2.5 rounded-[4px] bg-[#252522] dark:bg-[#F2EFE9] text-[#F8F7F3] dark:text-[#141412] font-heading text-xs font-medium hover:bg-[#C87550] dark:hover:bg-[#C87550] dark:hover:text-white transition-colors"
                  >
                    Open Full Study Library &rarr;
                  </Link>
                  <Link
                    href="/ai-hub"
                    className="px-4 py-2.5 rounded-[4px] border border-[#E7E3DB] dark:border-[#2B2924] bg-[#F8F7F3] dark:bg-[#141412] font-heading text-xs font-medium text-[#252522] dark:text-[#F2EFE9] hover:border-[#C87550] transition-colors"
                  >
                    Visit AI Hub
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <figure className="border border-[#E7E3DB] dark:border-[#2B2924] bg-[#EEEAE2] dark:bg-[#24221E] overflow-hidden">
                  <div className="relative h-60 w-full">
                    <Image
                      src="/images/editorial/cloud-systems.jpg"
                      alt="Pleiades high-performance computing server racks"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="px-4 py-2 text-xs text-[#77746D] dark:text-[#A6A299] bg-[#F8F7F3] dark:bg-[#141412] border-t border-[#E7E3DB] dark:border-[#2B2924]">
                    High-performance compute cluster · Photo: NASA Ames Research Center
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* Main Topics + Technical Essays */}
        <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <TechTopicsCatalog subjects={allSubjects} technicalEssays={technicalEssays} />
        </section>
      </main>

      <Footer />
    </div>
  );
}
