import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { journeyEntries, JourneyEntry } from "@/data/myJourneyData";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "My Journey — Personal Notes, Tech Projects & Lessons Learned",
  description:
    "Authentic notes from building Design The Thought—covering software workflows, real experiments, technical hurdles, and practical lessons.",
  alternates: {
    canonical: `${siteConfig.url}/my-journey`,
  },
  openGraph: {
    title: `My Journey | ${siteConfig.name}`,
    description:
      "Authentic notes from building Design The Thought—covering software workflows, real experiments, technical hurdles, and practical lessons.",
    url: `${siteConfig.url}/my-journey`,
    siteName: siteConfig.name,
    type: "website",
  },
};

function JourneyCard({ entry }: { entry: JourneyEntry }) {
  return (
    <article className="group bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] p-6 sm:p-8 hover:border-[#C87550] transition-colors flex flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-3 font-heading text-xs uppercase tracking-[0.08em] text-[#77746D] dark:text-[#A6A299] mb-3">
          <span className="px-2.5 py-0.5 rounded-[3px] bg-[#EEEAE2] dark:bg-[#24221E] text-[#252522] dark:text-[#F2EFE9] font-medium">
            {entry.theme}
          </span>
          <span>{entry.date}</span>
          <span>·</span>
          <span>{entry.readTime}</span>
        </div>

        <h3 className="font-heading text-2xl font-medium text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors mb-2.5 leading-snug">
          <Link href={`/my-journey/${entry.slug}`}>{entry.title}</Link>
        </h3>

        <p className="text-base text-[#77746D] dark:text-[#A6A299] leading-relaxed mb-5">
          {entry.subtitle}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#E7E3DB] dark:border-[#2B2924]">
        <div className="flex flex-wrap gap-1.5">
          {entry.toolsUsed.map((tool) => (
            <span
              key={tool}
              className="text-xs px-2.5 py-0.5 rounded-[3px] bg-[#F8F7F3] dark:bg-[#141412] border border-[#E7E3DB] dark:border-[#2B2924] text-[#77746D] dark:text-[#A6A299]"
            >
              {tool}
            </span>
          ))}
        </div>
        <Link
          href={`/my-journey/${entry.slug}`}
          className="font-heading text-xs font-medium text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] inline-flex items-center gap-1"
        >
          <span>Read journal note</span>
          <span>&rarr;</span>
        </Link>
      </div>
    </article>
  );
}

export default function MyJourneyPage() {
  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "My Journey", url: "/my-journey" },
    ],
    siteConfig.url
  );

  const personalEntries = journeyEntries.filter((e) => e.track === "Personal Journey");
  const techEntries = journeyEntries.filter((e) => e.track === "Tech Journey");

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F3] dark:bg-[#141412] text-[#252522] dark:text-[#F2EFE9] transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />

      <main className="flex-1">
        {/* Journal Hero */}
        <section className="pt-12 sm:pt-16 pb-12 border-b border-[#E7E3DB] dark:border-[#2B2924] bg-[#FFFFFF] dark:bg-[#1B1A17]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <p className="font-heading text-xs uppercase tracking-[0.1em] text-[#C87550] font-medium mb-3">
                  Personal Journal &amp; Build Notes
                </p>
                <h1 className="font-heading text-4xl sm:text-5xl lg:text-[54px] font-medium tracking-tight text-[#252522] dark:text-[#F2EFE9] leading-[1.12] mb-5">
                  My Journey Building &amp; Learning
                </h1>
                <p className="text-base sm:text-lg text-[#77746D] dark:text-[#A6A299] leading-relaxed max-w-2xl">
                  Honest logs from building this publication, testing AI developer workflows in real editors, seeing where experiments fell short, and turning mistakes into clearer habits.
                </p>
              </div>

              <div className="lg:col-span-5">
                <figure className="border border-[#E7E3DB] dark:border-[#2B2924] bg-[#EEEAE2] dark:bg-[#24221E] overflow-hidden">
                  <div className="relative h-60 sm:h-64 w-full">
                    <Image
                      src="/images/editorial/journey-journal.jpg"
                      alt="Open linen notebook with fountain pen and architectural ruler on pale wood desk"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="px-4 py-2 text-xs text-[#77746D] dark:text-[#A6A299] bg-[#F8F7F3] dark:bg-[#141412] border-t border-[#E7E3DB] dark:border-[#2B2924]">
                    Field Notes · Reflections &amp; Technical Experiments
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* Tech Journey & Personal Journey Tracks */}
        <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Tech Journey */}
          <div>
            <div className="pb-4 mb-7 border-b border-[#E7E3DB] dark:border-[#2B2924]">
              <span className="font-heading text-xs uppercase tracking-[0.08em] text-[#C87550] font-medium block mb-1">
                Tech Journey
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-medium text-[#252522] dark:text-[#F2EFE9]">
                Projects, Tools &amp; Daily Workflows
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {techEntries.map((entry) => (
                <JourneyCard key={entry.slug} entry={entry} />
              ))}
            </div>
          </div>

          {/* Personal Journey */}
          <div>
            <div className="pb-4 mb-7 border-b border-[#E7E3DB] dark:border-[#2B2924]">
              <span className="font-heading text-xs uppercase tracking-[0.08em] text-[#C87550] font-medium block mb-1">
                Personal Journey
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-medium text-[#252522] dark:text-[#F2EFE9]">
                Experiments, Hurdles &amp; Lessons Learned
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {personalEntries.map((entry) => (
                <JourneyCard key={entry.slug} entry={entry} />
              ))}
            </div>
          </div>

          {/* Connected Resources */}
          <div className="pt-10 border-t border-[#E7E3DB] dark:border-[#2B2924] grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link
              href="/articles/building-in-public-with-ai"
              className="p-6 bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] hover:border-[#C87550] transition-colors"
            >
              <span className="font-heading text-xs uppercase tracking-[0.08em] text-[#C87550] block mb-1.5">
                Engineering Notes
              </span>
              <h3 className="font-heading text-lg font-medium text-[#252522] dark:text-[#F2EFE9] mb-1">
                Building With AI APIs
              </h3>
              <p className="text-sm text-[#77746D] dark:text-[#A6A299]">
                Real lessons on response latency, keeping monthly token costs low, and reliability.
              </p>
            </Link>

            <Link
              href="/learn/tech-careers"
              className="p-6 bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] hover:border-[#C87550] transition-colors"
            >
              <span className="font-heading text-xs uppercase tracking-[0.08em] text-[#C87550] block mb-1.5">
                Career Reflections &amp; Guidance
              </span>
              <h3 className="font-heading text-lg font-medium text-[#252522] dark:text-[#F2EFE9] mb-1">
                Tech Careers Roadmap
              </h3>
              <p className="text-sm text-[#77746D] dark:text-[#A6A299]">
                Honest lessons on escaping tutorial loops, structuring portfolios, and working remotely.
              </p>
            </Link>

            <Link
              href="/learn/build-projects"
              className="p-6 bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] hover:border-[#C87550] transition-colors"
            >
              <span className="font-heading text-xs uppercase tracking-[0.08em] text-[#C87550] block mb-1.5">
                Hands-On Building
              </span>
              <h3 className="font-heading text-lg font-medium text-[#252522] dark:text-[#F2EFE9] mb-1">
                Project Guides &amp; Build Notes
              </h3>
              <p className="text-sm text-[#77746D] dark:text-[#A6A299]">
                Practical walkthroughs for scoping small software builds and deploying cleanly.
              </p>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
