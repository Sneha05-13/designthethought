import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import NewsletterSignup from "@/components/editorial/NewsletterSignup";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { journeyEntries } from "@/data/myJourneyData";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = buildPageMetadata({
  title: "My Journey — Personal Notes, Tech Projects & Lessons Learned",
  description:
    "Authentic notes from building Design The Thought—covering software workflows, real experiments, technical hurdles, and practical lessons.",
  path: "/my-journey",
});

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
    <div className="min-h-screen flex flex-col bg-[#F8F7F3] dark:bg-[#141412] text-[#252522] dark:text-[#F8F7F3] transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />

      <main className="flex-1">
        {/* 1. TEXT-ONLY PERSONAL MONOGRAPH HEADER (#FFFFFF) */}
        <section className="pt-12 sm:pt-16 pb-14 bg-[#FFFFFF] dark:bg-[#1B1B18] border-b border-[#E7E3DB] dark:border-[#2C2B26]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3 mb-5">
                  <span className="w-7 h-[2px] bg-[#C87550]" />
                  <span className="font-heading text-xs uppercase tracking-[0.14em] font-bold text-[#C87550]">
                    Personal Journal · Build Notes &amp; Reflections
                  </span>
                </div>
                <h1 className="font-heading text-[44px] sm:text-[52px] lg:text-[56px] font-extrabold tracking-[-0.03em] text-[#252522] dark:text-[#F8F7F3] leading-[1.06] mb-5">
                  Notes From Building &amp;
                  <br />
                  <span className="text-[#85866A]">Learning in Public.</span>
                </h1>
                <p className="text-base sm:text-[17px] text-[#77746D] dark:text-[#A6A39B] leading-[1.72] max-w-2xl mb-8">
                  Authentic logs from building Design The Thought from scratch, testing AI coding workflows in daily editors, observing where experiments broke down, and turning messy trials into clearer habits.
                </p>

                <a
                  href="#timeline"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#252522] dark:bg-[#F8F7F3] text-[#F8F7F3] dark:text-[#252522] font-heading text-xs uppercase tracking-[0.1em] font-bold hover:bg-[#C87550] dark:hover:bg-[#C87550] dark:hover:text-white transition-colors"
                >
                  Explore Journey Timeline &darr;
                </a>
              </div>

              {/* Right Pull-Quote & Tested Tools Note */}
              <aside className="lg:col-span-5 bg-[#F8F7F3] dark:bg-[#141412] border border-[#E7E3DB] dark:border-[#2C2B26] border-l-2 border-l-[#C87550] p-7">
                <span className="font-heading text-[11px] uppercase tracking-[0.12em] font-bold text-[#C87550] block mb-3">
                  Field Notebook Ethos
                </span>
                <blockquote className="font-heading text-xl font-bold text-[#252522] dark:text-[#F8F7F3] leading-snug mb-5">
                  &ldquo;Real progress rarely looks neat while it happens. Keep the messy experiments—they hold the sharpest lessons.&rdquo;
                </blockquote>

                <div className="pt-4 border-t border-[#E7E3DB] dark:border-[#2C2B26]">
                  <span className="font-heading text-[11px] uppercase tracking-[0.1em] font-bold text-[#85866A] block mb-2.5">
                    Tools Explored Across Logs
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {uniqueTools.map((tool) => (
                      <span
                        key={tool}
                        className="text-xs font-medium px-2.5 py-0.5 bg-[#FFFFFF] dark:bg-[#1B1B18] border border-[#E7E3DB] dark:border-[#2C2B26] text-[#77746D] dark:text-[#A6A39B]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* 2. STORYTELLING TIMELINE (#F8F7F3) */}
        <section id="timeline" className="py-16 sm:py-20 bg-[#F8F7F3] dark:bg-[#141412] border-b border-[#E7E3DB] dark:border-[#2C2B26] scroll-mt-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="pb-4 mb-12 border-b-2 border-[#252522] dark:border-[#3A3934] flex items-end justify-between">
              <div>
                <span className="font-heading text-xs uppercase tracking-[0.12em] text-[#C87550] font-bold block mb-1">
                  Chronicle
                </span>
                <h2 className="font-heading text-[28px] sm:text-[36px] font-extrabold text-[#252522] dark:text-[#F8F7F3]">
                  Chapters &amp; Milestones
                </h2>
              </div>
              <span className="hidden sm:inline font-heading text-xs font-bold text-[#85866A]">
                {journeyEntries.length} Journal Notes
              </span>
            </div>

            <div className="border-l border-[#E7E3DB] dark:border-[#2C2B26] pl-6 sm:pl-10 space-y-12">
              {journeyEntries.map((entry, idx) => {
                const worked = entry.sections.find((s) => s.heading === "What Worked Well");
                const learned = entry.sections.find((s) => s.heading === "Key Lessons Learned");

                return (
                  <article
                    key={entry.slug}
                    className="relative group bg-[#FFFFFF] dark:bg-[#1B1B18] border border-[#E7E3DB] dark:border-[#2C2B26] hover:border-[#C87550] p-7 sm:p-9 transition-colors"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[31px] sm:-left-[47px] top-9 w-3 h-3 bg-[#C87550]"
                    />

                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[#E7E3DB] dark:border-[#2C2B26] text-xs font-heading uppercase tracking-[0.08em]">
                      <div className="flex items-center gap-3 font-bold">
                        <span className="text-[#C87550]">Chapter 0{idx + 1}</span>
                        <span className="text-[#E7E3DB] dark:text-[#2C2B26]">/</span>
                        <span className="text-[#85866A]">{entry.track}</span>
                        <span className="text-[#E7E3DB] dark:text-[#2C2B26]">/</span>
                        <span className="text-[#77746D]">{entry.theme}</span>
                      </div>
                      <span className="font-semibold text-[#77746D] dark:text-[#A6A39B]">
                        {entry.date} · {entry.readTime}
                      </span>
                    </div>

                    <h3 className="font-heading text-2xl sm:text-[30px] font-extrabold text-[#252522] dark:text-[#F8F7F3] group-hover:text-[#C87550] transition-colors leading-snug mb-3">
                      <Link href={`/my-journey/${entry.slug}`}>{entry.title}</Link>
                    </h3>

                    <p className="text-base sm:text-[17px] text-[#77746D] dark:text-[#A6A39B] leading-[1.7] mb-6 max-w-3xl">
                      {entry.subtitle}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      {worked && (
                        <div className="pl-4 border-l-2 border-[#85866A]">
                          <span className="font-heading text-[11px] uppercase tracking-[0.1em] font-bold text-[#85866A] block mb-1">
                            What Held Up
                          </span>
                          <p className="text-sm text-[#77746D] dark:text-[#A6A39B] leading-[1.68] line-clamp-3">
                            {worked.body}
                          </p>
                        </div>
                      )}
                      {learned && (
                        <div className="pl-4 border-l-2 border-[#C87550]">
                          <span className="font-heading text-[11px] uppercase tracking-[0.1em] font-bold text-[#C87550] block mb-1">
                            Key Takeaway
                          </span>
                          <p className="text-sm text-[#77746D] dark:text-[#A6A39B] leading-[1.68] line-clamp-3">
                            {learned.body}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="pt-4 border-t border-[#E7E3DB] dark:border-[#2C2B26] flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-1.5">
                        {entry.toolsUsed.map((tool) => (
                          <span
                            key={tool}
                            className="text-xs font-medium px-2.5 py-0.5 bg-[#F8F7F3] dark:bg-[#141412] border border-[#E7E3DB] dark:border-[#2C2B26] text-[#77746D] dark:text-[#A6A39B]"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                      <Link
                        href={`/my-journey/${entry.slug}`}
                        className="font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#252522] dark:text-[#F8F7F3] group-hover:text-[#C87550] inline-flex items-center gap-1"
                      >
                        <span>Read full journal note</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. TRACK DIRECTORY SPLIT (#FFFFFF) */}
        <section className="py-16 bg-[#FFFFFF] dark:bg-[#1B1B18] border-b border-[#E7E3DB] dark:border-[#2C2B26]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="pb-3 mb-2 border-b-2 border-[#252522] dark:border-[#3A3934]">
                <span className="font-heading text-xs uppercase tracking-[0.12em] font-bold text-[#C87550] block mb-1">
                  Tech Journey
                </span>
                <h2 className="font-heading text-2xl sm:text-[28px] font-extrabold text-[#252522] dark:text-[#F8F7F3]">
                  Projects &amp; Daily Workflows
                </h2>
              </div>
              <div className="divide-y divide-[#E7E3DB] dark:divide-[#2C2B26]">
                {techEntries.map((entry) => (
                  <Link
                    key={entry.slug}
                    href={`/my-journey/${entry.slug}`}
                    className="group py-5 block"
                  >
                    <div className="flex items-center justify-between text-xs font-heading font-bold text-[#85866A] mb-1">
                      <span className="text-[#C87550]">{entry.theme}</span>
                      <span>{entry.date}</span>
                    </div>
                    <h3 className="font-heading text-xl font-bold text-[#252522] dark:text-[#F8F7F3] group-hover:text-[#C87550] group-hover:underline underline-offset-4 transition-colors mb-1.5">
                      {entry.title}
                    </h3>
                    <p className="text-[15px] text-[#77746D] dark:text-[#A6A39B] leading-[1.65]">
                      {entry.subtitle}
                    </p>
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <div className="pb-3 mb-2 border-b-2 border-[#252522] dark:border-[#3A3934]">
                <span className="font-heading text-xs uppercase tracking-[0.12em] font-bold text-[#85866A] block mb-1">
                  Personal Journey
                </span>
                <h2 className="font-heading text-2xl sm:text-[28px] font-extrabold text-[#252522] dark:text-[#F8F7F3]">
                  Experiments &amp; Lessons Learned
                </h2>
              </div>
              <div className="divide-y divide-[#E7E3DB] dark:divide-[#2C2B26]">
                {personalEntries.map((entry) => (
                  <Link
                    key={entry.slug}
                    href={`/my-journey/${entry.slug}`}
                    className="group py-5 block"
                  >
                    <div className="flex items-center justify-between text-xs font-heading font-bold text-[#85866A] mb-1">
                      <span className="text-[#C87550]">{entry.theme}</span>
                      <span>{entry.date}</span>
                    </div>
                    <h3 className="font-heading text-xl font-bold text-[#252522] dark:text-[#F8F7F3] group-hover:text-[#C87550] group-hover:underline underline-offset-4 transition-colors mb-1.5">
                      {entry.title}
                    </h3>
                    <p className="text-[15px] text-[#77746D] dark:text-[#A6A39B] leading-[1.65]">
                      {entry.subtitle}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. CONNECTED READING RESOURCES (#F8F7F3) */}
        <section className="py-14 bg-[#F8F7F3] dark:bg-[#141412]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="pb-4 mb-8 border-b border-[#E7E3DB] dark:border-[#2C2B26]">
              <span className="font-heading text-xs uppercase tracking-[0.12em] text-[#85866A] font-bold block mb-1">
                Continue Reading
              </span>
              <h2 className="font-heading text-[26px] sm:text-[32px] font-extrabold text-[#252522] dark:text-[#F8F7F3]">
                Related Articles &amp; Learning Guides
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Link
                href="/articles/building-in-public-with-ai"
                className="group p-6 bg-[#FFFFFF] dark:bg-[#1B1B18] border border-[#E7E3DB] dark:border-[#2C2B26] hover:border-[#C87550] transition-colors"
              >
                <span className="font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#C87550] block mb-2">
                  Engineering Notes
                </span>
                <h3 className="font-heading text-xl font-bold text-[#252522] dark:text-[#F8F7F3] group-hover:text-[#C87550] transition-colors mb-2">
                  Building With AI APIs
                </h3>
                <p className="text-sm text-[#77746D] dark:text-[#A6A39B] leading-[1.65]">
                  Real lessons on response latency, keeping monthly token costs low, and reliability.
                </p>
              </Link>

              <Link
                href="/learn/tech-careers"
                className="group p-6 bg-[#FFFFFF] dark:bg-[#1B1B18] border border-[#E7E3DB] dark:border-[#2C2B26] hover:border-[#C87550] transition-colors"
              >
                <span className="font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#C87550] block mb-2">
                  Career Reflections
                </span>
                <h3 className="font-heading text-xl font-bold text-[#252522] dark:text-[#F8F7F3] group-hover:text-[#C87550] transition-colors mb-2">
                  Tech Careers Roadmap
                </h3>
                <p className="text-sm text-[#77746D] dark:text-[#A6A39B] leading-[1.65]">
                  Honest lessons on escaping tutorial loops, structuring portfolios, and working remotely.
                </p>
              </Link>

              <Link
                href="/learn/build-projects"
                className="group p-6 bg-[#FFFFFF] dark:bg-[#1B1B18] border border-[#E7E3DB] dark:border-[#2C2B26] hover:border-[#C87550] transition-colors"
              >
                <span className="font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#C87550] block mb-2">
                  Hands-On Building
                </span>
                <h3 className="font-heading text-xl font-bold text-[#252522] dark:text-[#F8F7F3] group-hover:text-[#C87550] transition-colors mb-2">
                  Project Guides &amp; Build Notes
                </h3>
                <p className="text-sm text-[#77746D] dark:text-[#A6A39B] leading-[1.65]">
                  Practical walkthroughs for scoping small software builds and deploying cleanly.
                </p>
              </Link>
            </div>
          </div>
        </section>

        <NewsletterSignup />
      </main>

      <Footer />
    </div>
  );
}
