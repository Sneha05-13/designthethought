import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AsyncMediumFeed from "@/components/medium/AsyncMediumFeed";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { journeyEntries } from "@/data/myJourneyData";
import { renderInlineFormatting } from "@/components/learn/RichText";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = buildPageMetadata({
  title: "My Journey — Personal Notes, Tech Projects & Lessons Learned",
  description:
    "Authentic notes from building Design The Thought—covering software workflows, real experiments, technical hurdles, and practical lessons.",
  path: "/my-journey",
});

export const revalidate = 900;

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
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />

      <main className="flex-1 w-full">
        {/* 1. Personal Field Journal Hero */}
        <section className="w-full dtt-hero-glow py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <span className="inline-block font-mono text-[11px] uppercase tracking-[0.14em] font-semibold text-[#2563EB] dark:text-blue-400 mb-4">
                Personal Journal · Build Notes &amp; Reflections
              </span>
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-[52px] font-extrabold tracking-[-0.025em] text-slate-900 dark:text-slate-100 leading-[1.08] mb-5">
                Notes From Building &amp;
                <br />
                <span className="text-[#2563EB] dark:text-blue-400">Learning in Public.</span>
              </h1>
              <p className="text-base sm:text-[17px] text-slate-600 dark:text-slate-400 leading-[1.72] max-w-2xl mb-8">
                Authentic logs from building Design The Thought from scratch, testing AI coding workflows in daily editors, observing where experiments broke down, and turning messy trials into clearer habits.
              </p>

              <a
                href="#timeline"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563EB] text-white font-heading text-xs uppercase tracking-[0.08em] font-bold hover:bg-[#1D4ED8] transition-colors"
              >
                Explore Journey Timeline &darr;
              </a>
            </div>

            {/* Right Pull-Quote & Tested Tools Card */}
            <aside className="lg:col-span-5 rounded-2xl bg-slate-50/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 border-t-4 border-t-[#2563EB] p-7">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-[#2563EB] dark:text-blue-400 block mb-3">
                Field Notebook Ethos
              </span>
              <blockquote className="font-heading text-xl font-bold text-slate-900 dark:text-slate-100 leading-snug mb-5">
                &ldquo;Real progress rarely looks neat while it happens. Keep the messy experiments—they hold the sharpest lessons.&rdquo;
              </blockquote>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] font-semibold text-slate-600 dark:text-slate-400 block mb-2.5">
                  Tools Explored Across Logs
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {uniqueTools.map((tool) => (
                    <span
                      key={tool}
                      className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* 2. Consolidated Personal & Tech Journal Notes (Above Medium RSS) */}
        <section
          id="timeline"
          className="w-full border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 scroll-mt-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
            <div className="pb-4 mb-10 border-b border-slate-200 dark:border-slate-800 flex items-end justify-between">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#2563EB] dark:text-blue-400 font-semibold block mb-1">
                  Chronicle
                </span>
                <h2 className="font-heading text-[28px] sm:text-[36px] font-extrabold text-slate-900 dark:text-slate-100">
                  Build Logs, Notes &amp; Lessons Learned
                </h2>
              </div>
              <span className="hidden sm:inline font-heading text-xs font-bold text-slate-600 dark:text-slate-400">
                {journeyEntries.length} Complete Journal Notes
              </span>
            </div>

            <div className="border-l-2 border-blue-200 dark:border-slate-700 pl-6 sm:pl-10 space-y-12">
              {journeyEntries.map((entry, idx) => (
                <article
                  key={entry.slug}
                  id={entry.slug}
                  className="relative scroll-mt-24 rounded-2xl bg-slate-50/70 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-7 sm:p-9"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] sm:-left-[47px] top-9 w-3 h-3 rounded-full bg-[#527D9D] ring-4 ring-[#FFFFFF] dark:ring-[#15212C]"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-slate-200 dark:border-slate-800 text-xs font-mono uppercase tracking-[0.08em]">
                    <div className="flex flex-wrap items-center gap-2.5 font-semibold">
                      <span className="text-[#2563EB] dark:text-blue-400">Note 0{idx + 1}</span>
                      <span className="text-slate-300 dark:text-slate-600">/</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-[#2563EB] dark:text-blue-400">
                        {entry.track}
                      </span>
                      <span className="text-slate-300 dark:text-slate-600">/</span>
                      <span className="text-slate-600 dark:text-slate-400">{entry.theme}</span>
                    </div>
                    <span className="font-semibold text-slate-600">
                      {entry.date} · {entry.readTime}
                    </span>
                  </div>

                  <h3 className="font-heading text-2xl sm:text-[28px] font-extrabold text-slate-900 dark:text-slate-100 leading-snug mb-3">
                    <a href={`#${entry.slug}`} className="hover:text-[#2563EB] transition-colors">
                      {entry.title}
                    </a>
                  </h3>

                  <p className="text-base sm:text-[17px] text-slate-600 dark:text-slate-400 leading-[1.7] mb-7 max-w-3xl">
                    {entry.subtitle}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-7">
                    {entry.sections.map((section) => (
                      <section key={section.heading} className="space-y-1.5">
                        <h4 className="font-heading text-base font-bold text-slate-900 dark:text-slate-100">
                          {section.heading}
                        </h4>
                        <p className="text-sm text-slate-700 dark:text-slate-300 leading-[1.7]">
                          {renderInlineFormatting(section.body)}
                        </p>
                      </section>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-1.5">
                    {entry.toolsUsed.map((tool) => (
                      <span
                        key={tool}
                        className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Track Directory Split */}
        <section className="w-full border-t border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <div className="pb-3 mb-2 border-b border-slate-200 dark:border-slate-800">
                  <span className="font-mono text-xs uppercase tracking-[0.12em] font-semibold text-[#2563EB] dark:text-blue-400 block mb-1">
                    Tech Journey
                  </span>
                  <h2 className="font-heading text-2xl sm:text-[28px] font-extrabold text-slate-900 dark:text-slate-100">
                    Projects &amp; Daily Workflows
                  </h2>
                </div>
                <div className="divide-y divide-slate-200/80 dark:divide-slate-800">
                  {techEntries.map((entry) => (
                    <a
                      key={entry.slug}
                      href={`#${entry.slug}`}
                      className="group py-5 block"
                    >
                      <div className="flex items-center justify-between text-xs font-mono font-semibold text-slate-600 mb-1">
                        <span className="text-[#2563EB] dark:text-blue-400">{entry.theme}</span>
                        <span>{entry.date}</span>
                      </div>
                      <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-slate-100 group-hover:text-[#2563EB] dark:group-hover:text-blue-400 transition-colors mb-1.5">
                        {entry.title}
                      </h3>
                      <p className="text-[15px] text-slate-600 dark:text-slate-400 leading-[1.65]">
                        {entry.subtitle}
                      </p>
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <div className="pb-3 mb-2 border-b border-slate-200 dark:border-slate-800">
                  <span className="font-mono text-xs uppercase tracking-[0.12em] font-semibold text-[#2563EB] dark:text-blue-400 block mb-1">
                    Personal Journey
                  </span>
                  <h2 className="font-heading text-2xl sm:text-[28px] font-extrabold text-slate-900 dark:text-slate-100">
                    Experiments &amp; Lessons Learned
                  </h2>
                </div>
                <div className="divide-y divide-slate-200/80 dark:divide-slate-800">
                  {personalEntries.map((entry) => (
                    <a
                      key={entry.slug}
                      href={`#${entry.slug}`}
                      className="group py-5 block"
                    >
                      <div className="flex items-center justify-between text-xs font-mono font-semibold text-slate-600 mb-1">
                        <span className="text-[#2563EB] dark:text-blue-400">{entry.theme}</span>
                        <span>{entry.date}</span>
                      </div>
                      <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-slate-100 group-hover:text-[#2563EB] dark:group-hover:text-blue-400 transition-colors mb-1.5">
                        {entry.title}
                      </h3>
                      <p className="text-[15px] text-slate-600 dark:text-slate-400 leading-[1.65]">
                        {entry.subtitle}
                      </p>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Medium Personal Learning & Development Journey Posts */}
        <AsyncMediumFeed
          section="my-journey"
          eyebrow="Medium · Personal Journey"
          heading="Learning & Development Journey on Medium"
          subheading="Stories about learning HTML, CSS, JavaScript, C programming, mastering Git, and shipping personal web & app projects."
          band="white"
        />

        {/* 4. Connected Reading Resources */}
        <section className="w-full border-t border-slate-200 dark:border-slate-800 bg-blue-50 dark:bg-blue-950/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
            <div className="pb-4 mb-8 border-b border-slate-200 dark:border-slate-800">
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#2563EB] dark:text-blue-400 font-semibold block mb-1">
                Continue Reading
              </span>
              <h2 className="font-heading text-[26px] sm:text-[32px] font-extrabold text-slate-900 dark:text-slate-100">
                Related Articles &amp; Tools
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Link
                href="/articles/building-in-public-with-ai"
                className="group p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 editorial-card"
              >
                <span className="font-mono text-xs uppercase tracking-[0.08em] font-semibold text-[#2563EB] dark:text-blue-400 block mb-2">
                  Engineering Notes
                </span>
                <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-slate-100 group-hover:text-[#2563EB] dark:group-hover:text-blue-400 transition-colors mb-2">
                  Building With AI APIs
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-[1.65]">
                  Real lessons on response latency, keeping monthly token costs low, and reliability.
                </p>
              </Link>

              <Link
                href="/articles/micro-saas-startup-playbook"
                className="group p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 editorial-card"
              >
                <span className="font-mono text-xs uppercase tracking-[0.08em] font-semibold text-[#2563EB] dark:text-blue-400 block mb-2">
                  Independent Building
                </span>
                <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-slate-100 group-hover:text-[#2563EB] dark:group-hover:text-blue-400 transition-colors mb-2">
                  Solo Founder Micro-SaaS Playbook
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-[1.65]">
                  Validating niche software ideas early, pricing cleanly, and growing organically.
                </p>
              </Link>

              <Link
                href="/developer-tools"
                className="group p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 editorial-card"
              >
                <span className="font-mono text-xs uppercase tracking-[0.08em] font-semibold text-[#2563EB] dark:text-blue-400 block mb-2">
                  Browser Utilities
                </span>
                <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-slate-100 group-hover:text-[#2563EB] dark:group-hover:text-blue-400 transition-colors mb-2">
                  Developer Toolkit
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-[1.65]">
                  31 client-side JSON, CSS, SQL, Git, and generator utilities built to run locally.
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
