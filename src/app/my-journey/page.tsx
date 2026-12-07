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
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#EAECF5] dark:bg-[#090C12] text-[#172033] dark:text-[#F5F6FA] transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />

      <main className="flex-1 w-full px-3 sm:px-6 lg:px-8 pt-4 pb-8 space-y-8">
        {/* 1. Creative Tech Field Journal Hero Container */}
        <section
          className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[34px] border border-[#BDC7D8] dark:border-[#242C40] bg-[#D4DBE6] dark:bg-[#111622] px-6 sm:px-10 lg:px-12 py-10 sm:py-14 shadow-[0_20px_60px_-24px_rgba(22,30,52,0.16)]"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 62% 55% at 75% 25%, rgba(109,74,255,0.08), transparent 70%)",
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/55 dark:bg-[#192133] border border-white/80 dark:border-[#2E3952] mb-5">
                <span className="w-2 h-2 rounded-full bg-[#2B4EFF]" />
                <span className="font-heading text-xs uppercase tracking-[0.12em] font-bold text-[#2B4EFF] dark:text-[#5D7BFF]">
                  Personal Journal · Build Notes &amp; Reflections
                </span>
              </div>
              <h1 className="font-heading text-[40px] sm:text-[52px] lg:text-[56px] font-extrabold tracking-[-0.03em] text-[#172033] dark:text-[#F5F6FA] leading-[1.06] mb-5">
                Notes From Building &amp;
                <br />
                <span className="text-[#2B4EFF] dark:text-[#5D7BFF]">Learning in Public.</span>
              </h1>
              <p className="text-base sm:text-[17px] text-[#3F4A61] dark:text-[#A9B3C9] leading-[1.72] max-w-2xl mb-8">
                Authentic logs from building Design The Thought from scratch, testing AI coding workflows in daily editors, observing where experiments broke down, and turning messy trials into clearer habits.
              </p>

              <a
                href="#timeline"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#FFFFFF] dark:bg-[#2B4EFF] text-[#172033] dark:text-white font-heading text-xs uppercase tracking-[0.1em] font-bold hover:bg-[#172033] hover:text-white dark:hover:bg-[#5D7BFF] transition-colors shadow-xs"
              >
                Explore Journey Timeline &darr;
              </a>
            </div>

            {/* Right Pull-Quote & Tested Tools Card */}
            <aside className="lg:col-span-5 rounded-[24px] bg-[#FFFFFF]/80 dark:bg-[#151C2B]/90 border border-white/85 dark:border-[#263047] border-t-4 border-t-[#2B4EFF] p-7 shadow-xs">
              <span className="font-heading text-[11px] uppercase tracking-[0.12em] font-bold text-[#2B4EFF] dark:text-[#5D7BFF] block mb-3">
                Field Notebook Ethos
              </span>
              <blockquote className="font-heading text-xl font-bold text-[#172033] dark:text-[#F5F6FA] leading-snug mb-5">
                &ldquo;Real progress rarely looks neat while it happens. Keep the messy experiments—they hold the sharpest lessons.&rdquo;
              </blockquote>

              <div className="pt-4 border-t border-[#DCE2EE] dark:border-[#263047]">
                <span className="font-heading text-[11px] uppercase tracking-[0.1em] font-bold text-[#535E75] dark:text-[#9BA6BE] block mb-2.5">
                  Tools Explored Across Logs
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {uniqueTools.map((tool) => (
                    <span
                      key={tool}
                      className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-[#ECEFF5] dark:bg-[#1D2538] border border-[#D4DCEB] dark:border-[#2C364F] text-[#4C566E] dark:text-[#A9B3C9]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* 2. Storytelling Timeline */}
        <section
          id="timeline"
          className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#F5F7FB] dark:bg-[#131826] p-6 sm:p-10 lg:p-12 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)] scroll-mt-24"
        >
          <div className="pb-4 mb-12 border-b border-[#D7DFEC] dark:border-[#262F44] flex items-end justify-between">
            <div>
              <span className="font-heading text-xs uppercase tracking-[0.12em] text-[#2B4EFF] dark:text-[#5D7BFF] font-bold block mb-1">
                Chronicle
              </span>
              <h2 className="font-heading text-[28px] sm:text-[36px] font-extrabold text-[#172033] dark:text-[#F5F6FA]">
                Chapters &amp; Milestones
              </h2>
            </div>
            <span className="hidden sm:inline font-heading text-xs font-bold text-[#535E75] dark:text-[#9BA6BE]">
              {journeyEntries.length} Journal Notes
            </span>
          </div>

          <div className="border-l-2 border-[#C8D2E2] dark:border-[#273149] pl-6 sm:pl-10 space-y-10">
            {journeyEntries.map((entry, idx) => {
              const worked = entry.sections.find((s) => s.heading === "What Worked Well");
              const learned = entry.sections.find((s) => s.heading === "Key Lessons Learned");

              return (
                <article
                  key={entry.slug}
                  className="relative group rounded-[22px] bg-[#FFFFFF] dark:bg-[#171F30] border border-[#D4DCEB] dark:border-[#273149] p-7 sm:p-9 editorial-card"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] sm:-left-[47px] top-9 w-3 h-3 rounded-full bg-[#2B4EFF] ring-4 ring-[#F5F7FB] dark:ring-[#131826]"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[#DFE3EE] dark:border-[#252A3B] text-xs font-heading uppercase tracking-[0.08em]">
                    <div className="flex flex-wrap items-center gap-2.5 font-bold">
                      <span className="text-[#2B4EFF] dark:text-[#5D7BFF]">Chapter 0{idx + 1}</span>
                      <span className="text-[#DFE3EE] dark:text-[#252A3B]">/</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#ECEFF5] dark:bg-[#1D2130] text-[#6D4AFF] dark:text-[#957BFF]">
                        {entry.track}
                      </span>
                      <span className="text-[#DFE3EE] dark:text-[#252A3B]">/</span>
                      <span className="text-[#5E6270] dark:text-[#9BA1B4]">{entry.theme}</span>
                    </div>
                    <span className="font-semibold text-[#7C8191]">
                      {entry.date} · {entry.readTime}
                    </span>
                  </div>

                  <h3 className="font-heading text-2xl sm:text-[30px] font-extrabold text-[#161822] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] transition-colors leading-snug mb-3">
                    <Link href={`/my-journey/${entry.slug}`}>{entry.title}</Link>
                  </h3>

                  <p className="text-base sm:text-[17px] text-[#5E6270] dark:text-[#9BA1B4] leading-[1.7] mb-6 max-w-3xl">
                    {entry.subtitle}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    {worked && (
                      <div className="pl-4 border-l-2 border-[#6D4AFF]">
                        <span className="font-heading text-[11px] uppercase tracking-[0.1em] font-bold text-[#6D4AFF] dark:text-[#957BFF] block mb-1">
                          What Held Up
                        </span>
                        <p className="text-sm text-[#5E6270] dark:text-[#9BA1B4] leading-[1.68] line-clamp-3">
                          {worked.body}
                        </p>
                      </div>
                    )}
                    {learned && (
                      <div className="pl-4 border-l-2 border-[#2B4EFF]">
                        <span className="font-heading text-[11px] uppercase tracking-[0.1em] font-bold text-[#2B4EFF] dark:text-[#5D7BFF] block mb-1">
                          Key Takeaway
                        </span>
                        <p className="text-sm text-[#5E6270] dark:text-[#9BA1B4] leading-[1.68] line-clamp-3">
                          {learned.body}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-[#DFE3EE] dark:border-[#252A3B] flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {entry.toolsUsed.map((tool) => (
                        <span
                          key={tool}
                          className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-[#F7F8FA] dark:bg-[#0E1016] border border-[#DFE3EE] dark:border-[#252A3B] text-[#5E6270] dark:text-[#9BA1B4]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={`/my-journey/${entry.slug}`}
                      className="font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#161822] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>Read full journal note</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 3. Track Directory Split */}
        <section className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#FFFFFF] dark:bg-[#131826] p-6 sm:p-10 lg:p-12 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="pb-3 mb-2 border-b border-[#DFE3EE] dark:border-[#252A3B]">
                <span className="font-heading text-xs uppercase tracking-[0.12em] font-bold text-[#2B4EFF] dark:text-[#5D7BFF] block mb-1">
                  Tech Journey
                </span>
                <h2 className="font-heading text-2xl sm:text-[28px] font-extrabold text-[#161822] dark:text-[#F5F6FA]">
                  Projects &amp; Daily Workflows
                </h2>
              </div>
              <div className="divide-y divide-[#DFE3EE] dark:divide-[#252A3B]">
                {techEntries.map((entry) => (
                  <Link
                    key={entry.slug}
                    href={`/my-journey/${entry.slug}`}
                    className="group py-5 block"
                  >
                    <div className="flex items-center justify-between text-xs font-heading font-bold text-[#7C8191] mb-1">
                      <span className="text-[#2B4EFF] dark:text-[#5D7BFF]">{entry.theme}</span>
                      <span>{entry.date}</span>
                    </div>
                    <h3 className="font-heading text-xl font-bold text-[#161822] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] transition-colors mb-1.5">
                      {entry.title}
                    </h3>
                    <p className="text-[15px] text-[#5E6270] dark:text-[#9BA1B4] leading-[1.65]">
                      {entry.subtitle}
                    </p>
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <div className="pb-3 mb-2 border-b border-[#DFE3EE] dark:border-[#252A3B]">
                <span className="font-heading text-xs uppercase tracking-[0.12em] font-bold text-[#6D4AFF] dark:text-[#957BFF] block mb-1">
                  Personal Journey
                </span>
                <h2 className="font-heading text-2xl sm:text-[28px] font-extrabold text-[#161822] dark:text-[#F5F6FA]">
                  Experiments &amp; Lessons Learned
                </h2>
              </div>
              <div className="divide-y divide-[#DFE3EE] dark:divide-[#252A3B]">
                {personalEntries.map((entry) => (
                  <Link
                    key={entry.slug}
                    href={`/my-journey/${entry.slug}`}
                    className="group py-5 block"
                  >
                    <div className="flex items-center justify-between text-xs font-heading font-bold text-[#7C8191] mb-1">
                      <span className="text-[#6D4AFF] dark:text-[#957BFF]">{entry.theme}</span>
                      <span>{entry.date}</span>
                    </div>
                    <h3 className="font-heading text-xl font-bold text-[#161822] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] transition-colors mb-1.5">
                      {entry.title}
                    </h3>
                    <p className="text-[15px] text-[#5E6270] dark:text-[#9BA1B4] leading-[1.65]">
                      {entry.subtitle}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Connected Reading Resources */}
        <section className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#D9E0EB] dark:bg-[#101521] p-6 sm:p-10 lg:p-12 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)]">
          <div>
            <div className="pb-4 mb-8 border-b border-[#BCC7D9] dark:border-[#262F44]">
              <span className="font-heading text-xs uppercase tracking-[0.12em] text-[#2B4EFF] dark:text-[#5D7BFF] font-bold block mb-1">
                Continue Reading
              </span>
              <h2 className="font-heading text-[26px] sm:text-[32px] font-extrabold text-[#172033] dark:text-[#F5F6FA]">
                Related Articles &amp; Learning Guides
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Link
                href="/articles/building-in-public-with-ai"
                className="group p-6 rounded-[22px] bg-[#FFFFFF] dark:bg-[#151C2B] border border-[#C5CFE0] dark:border-[#263047] editorial-card"
              >
                <span className="font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#2B4EFF] dark:text-[#5D7BFF] block mb-2">
                  Engineering Notes
                </span>
                <h3 className="font-heading text-xl font-bold text-[#161822] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] transition-colors mb-2">
                  Building With AI APIs
                </h3>
                <p className="text-sm text-[#5E6270] dark:text-[#9BA1B4] leading-[1.65]">
                  Real lessons on response latency, keeping monthly token costs low, and reliability.
                </p>
              </Link>

              <Link
                href="/learn/tech-careers"
                className="group p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#151822] border border-[#DFE3EE] dark:border-[#252A3B] editorial-card"
              >
                <span className="font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#2B4EFF] dark:text-[#5D7BFF] block mb-2">
                  Career Reflections
                </span>
                <h3 className="font-heading text-xl font-bold text-[#161822] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] transition-colors mb-2">
                  Tech Careers Roadmap
                </h3>
                <p className="text-sm text-[#5E6270] dark:text-[#9BA1B4] leading-[1.65]">
                  Honest lessons on escaping tutorial loops, structuring portfolios, and working remotely.
                </p>
              </Link>

              <Link
                href="/learn/build-projects"
                className="group p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#151822] border border-[#DFE3EE] dark:border-[#252A3B] editorial-card"
              >
                <span className="font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#2B4EFF] dark:text-[#5D7BFF] block mb-2">
                  Hands-On Building
                </span>
                <h3 className="font-heading text-xl font-bold text-[#161822] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] transition-colors mb-2">
                  Project Guides &amp; Build Notes
                </h3>
                <p className="text-sm text-[#5E6270] dark:text-[#9BA1B4] leading-[1.65]">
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
