import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { journeyEntries, JourneyEntry } from "@/data/myJourneyData";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = buildPageMetadata({
  title: "My Journey — Personal Notes, Tech Projects & Lessons Learned",
  description:
    "Authentic notes from building Design The Thought—covering software workflows, real experiments, technical hurdles, and practical lessons.",
  path: "/my-journey",
});

function JourneyCard({ entry }: { entry: JourneyEntry }) {
  return (
    <article className="group bg-[#F8F7F3] dark:bg-[#141412] border border-[#E7E3DB] dark:border-[#2B2924] p-6 sm:p-7 hover:border-[#C87550] editorial-card flex flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-2.5 font-heading text-xs uppercase tracking-[0.08em] font-medium text-[#5E5B54] dark:text-[#B5B1A8] mb-3">
          <span className="px-2.5 py-0.5 rounded-[3px] bg-[#EEEAE2] dark:bg-[#24221E] text-[#C87550] font-semibold">
            {entry.theme}
          </span>
          <span>{entry.date}</span>
          <span>·</span>
          <span>{entry.readTime}</span>
        </div>

        <h3 className="font-heading text-2xl font-bold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors mb-2.5 leading-snug">
          <Link href={`/my-journey/${entry.slug}`}>{entry.title}</Link>
        </h3>

        <p className="text-base text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.68] mb-5">
          {entry.subtitle}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#E7E3DB] dark:border-[#2B2924]">
        <div className="flex flex-wrap gap-1.5">
          {entry.toolsUsed.map((tool) => (
            <span
              key={tool}
              className="text-xs font-medium px-2.5 py-0.5 rounded-[3px] bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] text-[#5E5B54] dark:text-[#B5B1A8]"
            >
              {tool}
            </span>
          ))}
        </div>
        <Link
          href={`/my-journey/${entry.slug}`}
          className="font-heading text-xs font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] inline-flex items-center gap-1 transition-colors"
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
  const uniqueTools = Array.from(new Set(journeyEntries.flatMap((e) => e.toolsUsed)));

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F3] dark:bg-[#141412] text-[#252522] dark:text-[#F2EFE9] transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />

      <main className="flex-1">
        {/* Journal Story Intro Hero */}
        <section className="pt-12 sm:pt-16 pb-14 border-b border-[#E7E3DB] dark:border-[#2B2924] bg-[#FFFFFF] dark:bg-[#1B1A17]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[4px] bg-[#F8F7F3] dark:bg-[#141412] border border-[#E7E3DB] dark:border-[#2B2924] mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C87550]" />
                  <span className="font-heading text-[11px] uppercase tracking-[0.1em] text-[#5E5B54] dark:text-[#B5B1A8] font-semibold">
                    Personal Journal &amp; Build-in-Public Notes
                  </span>
                </div>
                <h1 className="font-heading text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-[#252522] dark:text-[#F2EFE9] leading-[1.1] mb-5">
                  Notes From Building, Testing &amp; Learning
                </h1>
                <p className="text-base sm:text-lg text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.7] max-w-2xl mb-7">
                  An unfiltered record of building Design The Thought from scratch, testing AI developer workflows in real projects, observing what holds up outside demos, and turning messy trials into durable craft.
                </p>

                <div className="flex flex-wrap gap-3 mb-8">
                  <a
                    href="#timeline"
                    className="px-5 py-2.5 rounded-[4px] bg-[#252522] dark:bg-[#F2EFE9] text-[#F8F7F3] dark:text-[#141412] font-heading text-sm font-semibold hover:bg-[#C87550] dark:hover:bg-[#C87550] dark:hover:text-white transition-colors"
                  >
                    Explore Journey Timeline &darr;
                  </a>
                  <Link
                    href="/learn/build-projects"
                    className="px-5 py-2.5 rounded-[4px] border border-[#E7E3DB] dark:border-[#2B2924] bg-[#F8F7F3] dark:bg-[#141412] font-heading text-sm font-semibold text-[#252522] dark:text-[#F2EFE9] hover:border-[#C87550] transition-colors"
                  >
                    Project Build Guides
                  </Link>
                </div>

                {/* Story Snapshot */}
                <div className="pt-5 border-t border-[#E7E3DB] dark:border-[#2B2924] grid grid-cols-3 gap-4 text-xs">
                  <div>
                    <span className="font-heading text-lg font-bold text-[#252522] dark:text-[#F2EFE9] block">
                      {journeyEntries.length}
                    </span>
                    <span className="text-[#5E5B54] dark:text-[#B5B1A8] font-medium">Field Notes</span>
                  </div>
                  <div>
                    <span className="font-heading text-lg font-bold text-[#252522] dark:text-[#F2EFE9] block">
                      2
                    </span>
                    <span className="text-[#5E5B54] dark:text-[#B5B1A8] font-medium">Narrative Tracks</span>
                  </div>
                  <div>
                    <span className="font-heading text-lg font-bold text-[#252522] dark:text-[#F2EFE9] block">
                      {uniqueTools.length}
                    </span>
                    <span className="text-[#5E5B54] dark:text-[#B5B1A8] font-medium">Tools Tested</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <figure className="border border-[#E7E3DB] dark:border-[#2B2924] bg-[#EEEAE2] dark:bg-[#24221E] overflow-hidden group">
                  <div className="relative h-64 sm:h-72 w-full overflow-hidden">
                    <Image
                      src="/images/editorial/journey-journal.jpg"
                      alt="Open linen notebook with fountain pen and architectural ruler on pale wood desk"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover group-hover:scale-[1.02] transition-transform duration-700"
                    />
                  </div>
                  <figcaption className="px-4 py-2.5 text-xs text-[#5E5B54] dark:text-[#B5B1A8] bg-[#F8F7F3] dark:bg-[#141412] border-t border-[#E7E3DB] dark:border-[#2B2924] flex items-center justify-between">
                    <span>Field Notes · Reflections &amp; Experiments</span>
                    <span className="font-heading text-[11px] uppercase tracking-[0.08em] font-semibold text-[#C87550]">
                      Notebook
                    </span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* Chronological Journey Timeline */}
        <section id="timeline" className="py-16 border-b border-[#E7E3DB] dark:border-[#2B2924] scroll-mt-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Left Manifesto & Stack */}
              <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
                <div>
                  <span className="font-heading text-xs uppercase tracking-[0.08em] text-[#C87550] font-semibold block mb-1.5">
                    Milestones
                  </span>
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#252522] dark:text-[#F2EFE9] mb-3">
                    How the Work Evolved
                  </h2>
                  <p className="text-sm sm:text-base text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.68]">
                    Every entry follows the same simple template: why I tried it, what actually broke or slowed me down, and what lesson carried forward.
                  </p>
                </div>

                <div className="p-5 bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924]">
                  <span className="font-heading text-[11px] uppercase tracking-[0.08em] text-[#C87550] font-semibold block mb-3">
                    Tools Explored Along the Way
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {uniqueTools.map((tool) => (
                      <span
                        key={tool}
                        className="text-xs font-medium px-2.5 py-1 rounded-[3px] bg-[#F8F7F3] dark:bg-[#141412] border border-[#E7E3DB] dark:border-[#2B2924] text-[#252522] dark:text-[#F2EFE9]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Vertical Timeline */}
              <div className="lg:col-span-8 relative pl-6 sm:pl-8 border-l-2 border-[#E7E3DB] dark:border-[#2B2924] space-y-8">
                {journeyEntries.map((entry, idx) => {
                  const keyLesson = entry.sections.find((s) => s.heading === "Key Lessons Learned");
                  return (
                    <article key={entry.slug} className="relative group">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[33px] sm:-left-[41px] top-6 w-4 h-4 rounded-full bg-[#F8F7F3] dark:bg-[#141412] border-2 border-[#C87550] group-hover:bg-[#C87550] transition-colors"
                      />
                      <div className="bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] hover:border-[#C87550] editorial-card p-6 sm:p-7">
                        <div className="flex flex-wrap items-center justify-between gap-2 font-heading text-xs uppercase tracking-[0.08em] text-[#5E5B54] dark:text-[#B5B1A8] mb-3">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-[#C87550]">
                              Milestone 0{idx + 1}
                            </span>
                            <span>·</span>
                            <span className="px-2 py-0.5 rounded-[3px] bg-[#EEEAE2] dark:bg-[#24221E] text-[#252522] dark:text-[#F2EFE9] font-semibold">
                              {entry.track}
                            </span>
                          </div>
                          <span>
                            {entry.date} · {entry.readTime}
                          </span>
                        </div>

                        <h3 className="font-heading text-2xl font-bold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors mb-2 leading-snug">
                          <Link href={`/my-journey/${entry.slug}`}>{entry.title}</Link>
                        </h3>

                        <p className="text-sm sm:text-base text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.68] mb-4">
                          {entry.subtitle}
                        </p>

                        {keyLesson && (
                          <div className="p-4 bg-[#F8F7F3] dark:bg-[#141412] border-l-2 border-[#C87550] mb-4">
                            <span className="font-heading text-[10px] uppercase tracking-[0.08em] font-semibold text-[#C87550] block mb-1">
                              Core Takeaway
                            </span>
                            <p className="text-xs sm:text-sm text-[#252522]/90 dark:text-[#F2EFE9]/90 leading-relaxed line-clamp-2">
                              {keyLesson.body}
                            </p>
                          </div>
                        )}

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E7E3DB] dark:border-[#2B2924]">
                          <div className="flex flex-wrap gap-1.5">
                            {entry.toolsUsed.map((tool) => (
                              <span
                                key={tool}
                                className="text-[11px] font-medium px-2 py-0.5 rounded-[3px] bg-[#F8F7F3] dark:bg-[#141412] border border-[#E7E3DB] dark:border-[#2B2924] text-[#5E5B54] dark:text-[#B5B1A8]"
                              >
                                {tool}
                              </span>
                            ))}
                          </div>
                          <Link
                            href={`/my-journey/${entry.slug}`}
                            className="font-heading text-xs font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550]"
                          >
                            Read full log &rarr;
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Tech Journey & Personal Journey Tracks */}
        <section className="py-16 bg-[#FFFFFF] dark:bg-[#1B1A17] border-b border-[#E7E3DB] dark:border-[#2B2924]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            {/* Tech Journey */}
            <div>
              <div className="pb-4 mb-7 border-b border-[#E7E3DB] dark:border-[#2B2924]">
                <span className="font-heading text-xs uppercase tracking-[0.08em] text-[#C87550] font-semibold block mb-1">
                  Tech Journey
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#252522] dark:text-[#F2EFE9]">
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
                <span className="font-heading text-xs uppercase tracking-[0.08em] text-[#C87550] font-semibold block mb-1">
                  Personal Journey
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#252522] dark:text-[#F2EFE9]">
                  Experiments, Hurdles &amp; Lessons Learned
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {personalEntries.map((entry) => (
                  <JourneyCard key={entry.slug} entry={entry} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Connected Resources */}
        <section className="py-14 bg-[#EEEAE2]/65 dark:bg-[#161513]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="pb-4 mb-7 border-b border-[#E7E3DB] dark:border-[#2B2924]">
              <span className="font-heading text-xs uppercase tracking-[0.08em] text-[#C87550] font-semibold block mb-1">
                Continue Exploring
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#252522] dark:text-[#F2EFE9]">
                Connected Notes &amp; Study Paths
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Link
                href="/articles/building-in-public-with-ai"
                className="group p-6 bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] hover:border-[#C87550] editorial-card"
              >
                <span className="font-heading text-xs uppercase tracking-[0.08em] font-semibold text-[#C87550] block mb-1.5">
                  Engineering Notes
                </span>
                <h3 className="font-heading text-lg font-bold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors mb-1.5">
                  Building With AI APIs
                </h3>
                <p className="text-sm text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.65]">
                  Real lessons on response latency, keeping monthly token costs low, and reliability.
                </p>
              </Link>

              <Link
                href="/learn/tech-careers"
                className="group p-6 bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] hover:border-[#C87550] editorial-card"
              >
                <span className="font-heading text-xs uppercase tracking-[0.08em] font-semibold text-[#C87550] block mb-1.5">
                  Career Reflections &amp; Guidance
                </span>
                <h3 className="font-heading text-lg font-bold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors mb-1.5">
                  Tech Careers Roadmap
                </h3>
                <p className="text-sm text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.65]">
                  Honest lessons on escaping tutorial loops, structuring portfolios, and working remotely.
                </p>
              </Link>

              <Link
                href="/learn/build-projects"
                className="group p-6 bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] hover:border-[#C87550] editorial-card"
              >
                <span className="font-heading text-xs uppercase tracking-[0.08em] font-semibold text-[#C87550] block mb-1.5">
                  Hands-On Building
                </span>
                <h3 className="font-heading text-lg font-bold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors mb-1.5">
                  Project Guides &amp; Build Notes
                </h3>
                <p className="text-sm text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.65]">
                  Practical walkthroughs for scoping small software builds and deploying cleanly.
                </p>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
