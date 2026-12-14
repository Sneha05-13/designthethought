import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import NewsletterSignup from "@/components/editorial/NewsletterSignup";
import MediumFeedSection from "@/components/medium/MediumFeedSection";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { fetchMediumArticles, filterMediumArticlesBySection } from "@/lib/mediumRss";
import { journeyEntries } from "@/data/myJourneyData";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = buildPageMetadata({
  title: "My Journey — Personal Notes, Tech Projects & Lessons Learned",
  description:
    "Authentic notes from building Design The Thought—covering software workflows, real experiments, technical hurdles, and practical lessons.",
  path: "/my-journey",
});

export const revalidate = 900;

export default async function MyJourneyPage() {
  const mediumFeed = await fetchMediumArticles();
  const mediumJourneyPosts = filterMediumArticlesBySection(mediumFeed.posts, "my-journey");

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
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#F4F9FD] dark:bg-[#0F1821] text-[#283D50] dark:text-[#EAF2F8] transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />

      <main className="flex-1 w-full">
        {/* 1. Personal Field Journal Hero */}
        <section className="w-full bg-[#F4F9FD] dark:bg-[#0F1821] py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <span className="inline-block font-mono text-[11px] uppercase tracking-[0.14em] font-semibold text-[#527D9D] dark:text-[#7DAAC9] mb-4">
                Personal Journal · Build Notes &amp; Reflections
              </span>
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-[52px] font-extrabold tracking-[-0.025em] text-[#283D50] dark:text-[#EAF2F8] leading-[1.08] mb-5">
                Notes From Building &amp;
                <br />
                <span className="text-[#527D9D] dark:text-[#7DAAC9]">Learning in Public.</span>
              </h1>
              <p className="text-base sm:text-[17px] text-[#687A89] dark:text-[#9BB0C2] leading-[1.72] max-w-2xl mb-8">
                Authentic logs from building Design The Thought from scratch, testing AI coding workflows in daily editors, observing where experiments broke down, and turning messy trials into clearer habits.
              </p>

              <a
                href="#timeline"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[6px] bg-[#283D50] dark:bg-[#527D9D] text-white font-heading text-xs uppercase tracking-[0.08em] font-bold hover:bg-[#527D9D] dark:hover:bg-[#7DAAC9] transition-colors"
              >
                Explore Journey Timeline &darr;
              </a>
            </div>

            {/* Right Pull-Quote & Tested Tools Card */}
            <aside className="lg:col-span-5 rounded-[8px] bg-[#EAF3FA] dark:bg-[#13222F] border border-[#DCE8F1] dark:border-[#24384A] border-t-4 border-t-[#527D9D] p-7">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-[#527D9D] dark:text-[#7DAAC9] block mb-3">
                Field Notebook Ethos
              </span>
              <blockquote className="font-heading text-xl font-bold text-[#283D50] dark:text-[#EAF2F8] leading-snug mb-5">
                &ldquo;Real progress rarely looks neat while it happens. Keep the messy experiments—they hold the sharpest lessons.&rdquo;
              </blockquote>

              <div className="pt-4 border-t border-[#DCE8F1] dark:border-[#24384A]">
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] font-semibold text-[#687A89] dark:text-[#9BB0C2] block mb-2.5">
                  Tools Explored Across Logs
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {uniqueTools.map((tool) => (
                    <span
                      key={tool}
                      className="text-xs font-medium px-2.5 py-0.5 rounded-[4px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] text-[#687A89] dark:text-[#9BB0C2]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* 1B. Medium Personal Learning & Development Journey Posts */}
        <MediumFeedSection
          initialPosts={mediumJourneyPosts}
          initialError={mediumFeed.error}
          section="my-journey"
          eyebrow="Medium · Personal Journey"
          heading="Learning & Development Journey on Medium"
          subheading="Stories about learning HTML, CSS, JavaScript, C programming, mastering Git, and shipping personal web & app projects."
          band="white"
        />

        {/* 2. Storytelling Timeline */}
        <section
          id="timeline"
          className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#EAF3FA] dark:bg-[#13222F] scroll-mt-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
            <div className="pb-4 mb-12 border-b border-[#DCE8F1] dark:border-[#24384A] flex items-end justify-between">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#527D9D] dark:text-[#7DAAC9] font-semibold block mb-1">
                  Chronicle
                </span>
                <h2 className="font-heading text-[28px] sm:text-[36px] font-extrabold text-[#283D50] dark:text-[#EAF2F8]">
                  Chapters &amp; Milestones
                </h2>
              </div>
              <span className="hidden sm:inline font-heading text-xs font-bold text-[#687A89] dark:text-[#9BB0C2]">
                {journeyEntries.length} Journal Notes
              </span>
            </div>

            <div className="border-l-2 border-[#A9CCE5] dark:border-[#33536D] pl-6 sm:pl-10 space-y-10">
              {journeyEntries.map((entry, idx) => {
                const worked = entry.sections.find((s) => s.heading === "What Worked Well");
                const learned = entry.sections.find((s) => s.heading === "Key Lessons Learned");

                return (
                  <article
                    key={entry.slug}
                    className="relative group rounded-[8px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] p-7 sm:p-9 editorial-card"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[31px] sm:-left-[47px] top-9 w-3 h-3 rounded-full bg-[#527D9D] ring-4 ring-[#EAF3FA] dark:ring-[#13222F]"
                    />

                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[#DCE8F1] dark:border-[#24384A] text-xs font-mono uppercase tracking-[0.08em]">
                      <div className="flex flex-wrap items-center gap-2.5 font-semibold">
                        <span className="text-[#527D9D] dark:text-[#7DAAC9]">Chapter 0{idx + 1}</span>
                        <span className="text-[#A9CCE5] dark:text-[#33536D]">/</span>
                        <span className="px-2.5 py-0.5 rounded-[4px] bg-[#E5F1FA] dark:bg-[#172837] text-[#527D9D] dark:text-[#7DAAC9]">
                          {entry.track}
                        </span>
                        <span className="text-[#A9CCE5] dark:text-[#33536D]">/</span>
                        <span className="text-[#687A89] dark:text-[#9BB0C2]">{entry.theme}</span>
                      </div>
                      <span className="font-semibold text-[#687A89]">
                        {entry.date} · {entry.readTime}
                      </span>
                    </div>

                    <h3 className="font-heading text-2xl sm:text-[28px] font-extrabold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] dark:group-hover:text-[#7DAAC9] transition-colors leading-snug mb-3">
                      <Link href={`/my-journey/${entry.slug}`}>{entry.title}</Link>
                    </h3>

                    <p className="text-base sm:text-[17px] text-[#687A89] dark:text-[#9BB0C2] leading-[1.7] mb-6 max-w-3xl">
                      {entry.subtitle}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      {worked && (
                        <div className="pl-4 border-l-2 border-[#A9CCE5]">
                          <span className="font-mono text-[11px] uppercase tracking-[0.1em] font-semibold text-[#527D9D] dark:text-[#7DAAC9] block mb-1">
                            What Held Up
                          </span>
                          <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] leading-[1.68] line-clamp-3">
                            {worked.body}
                          </p>
                        </div>
                      )}
                      {learned && (
                        <div className="pl-4 border-l-2 border-[#527D9D]">
                          <span className="font-mono text-[11px] uppercase tracking-[0.1em] font-semibold text-[#527D9D] dark:text-[#7DAAC9] block mb-1">
                            Key Takeaway
                          </span>
                          <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] leading-[1.68] line-clamp-3">
                            {learned.body}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="pt-4 border-t border-[#DCE8F1] dark:border-[#24384A] flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-1.5">
                        {entry.toolsUsed.map((tool) => (
                          <span
                            key={tool}
                            className="text-xs font-medium px-2.5 py-0.5 rounded-[4px] bg-[#F4F9FD] dark:bg-[#0F1821] border border-[#DCE8F1] dark:border-[#24384A] text-[#687A89] dark:text-[#9BB0C2]"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                      <Link
                        href={`/my-journey/${entry.slug}`}
                        className="font-heading text-xs uppercase tracking-[0.08em] font-bold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] dark:group-hover:text-[#7DAAC9] inline-flex items-center gap-1.5 transition-colors"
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

        {/* 3. Track Directory Split */}
        <section className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <div className="pb-3 mb-2 border-b border-[#DCE8F1] dark:border-[#24384A]">
                  <span className="font-mono text-xs uppercase tracking-[0.12em] font-semibold text-[#527D9D] dark:text-[#7DAAC9] block mb-1">
                    Tech Journey
                  </span>
                  <h2 className="font-heading text-2xl sm:text-[28px] font-extrabold text-[#283D50] dark:text-[#EAF2F8]">
                    Projects &amp; Daily Workflows
                  </h2>
                </div>
                <div className="divide-y divide-[#DCE8F1] dark:divide-[#24384A]">
                  {techEntries.map((entry) => (
                    <Link
                      key={entry.slug}
                      href={`/my-journey/${entry.slug}`}
                      className="group py-5 block"
                    >
                      <div className="flex items-center justify-between text-xs font-mono font-semibold text-[#687A89] mb-1">
                        <span className="text-[#527D9D] dark:text-[#7DAAC9]">{entry.theme}</span>
                        <span>{entry.date}</span>
                      </div>
                      <h3 className="font-heading text-xl font-bold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] dark:group-hover:text-[#7DAAC9] transition-colors mb-1.5">
                        {entry.title}
                      </h3>
                      <p className="text-[15px] text-[#687A89] dark:text-[#9BB0C2] leading-[1.65]">
                        {entry.subtitle}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <div className="pb-3 mb-2 border-b border-[#DCE8F1] dark:border-[#24384A]">
                  <span className="font-mono text-xs uppercase tracking-[0.12em] font-semibold text-[#527D9D] dark:text-[#7DAAC9] block mb-1">
                    Personal Journey
                  </span>
                  <h2 className="font-heading text-2xl sm:text-[28px] font-extrabold text-[#283D50] dark:text-[#EAF2F8]">
                    Experiments &amp; Lessons Learned
                  </h2>
                </div>
                <div className="divide-y divide-[#DCE8F1] dark:divide-[#24384A]">
                  {personalEntries.map((entry) => (
                    <Link
                      key={entry.slug}
                      href={`/my-journey/${entry.slug}`}
                      className="group py-5 block"
                    >
                      <div className="flex items-center justify-between text-xs font-mono font-semibold text-[#687A89] mb-1">
                        <span className="text-[#527D9D] dark:text-[#7DAAC9]">{entry.theme}</span>
                        <span>{entry.date}</span>
                      </div>
                      <h3 className="font-heading text-xl font-bold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] dark:group-hover:text-[#7DAAC9] transition-colors mb-1.5">
                        {entry.title}
                      </h3>
                      <p className="text-[15px] text-[#687A89] dark:text-[#9BB0C2] leading-[1.65]">
                        {entry.subtitle}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Connected Reading Resources */}
        <section className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#E5F1FA] dark:bg-[#172837]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
            <div className="pb-4 mb-8 border-b border-[#DCE8F1] dark:border-[#24384A]">
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#527D9D] dark:text-[#7DAAC9] font-semibold block mb-1">
                Continue Reading
              </span>
              <h2 className="font-heading text-[26px] sm:text-[32px] font-extrabold text-[#283D50] dark:text-[#EAF2F8]">
                Related Articles &amp; Learning Guides
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Link
                href="/articles/building-in-public-with-ai"
                className="group p-6 rounded-[8px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] editorial-card"
              >
                <span className="font-mono text-xs uppercase tracking-[0.08em] font-semibold text-[#527D9D] dark:text-[#7DAAC9] block mb-2">
                  Engineering Notes
                </span>
                <h3 className="font-heading text-xl font-bold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] dark:group-hover:text-[#7DAAC9] transition-colors mb-2">
                  Building With AI APIs
                </h3>
                <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] leading-[1.65]">
                  Real lessons on response latency, keeping monthly token costs low, and reliability.
                </p>
              </Link>

              <Link
                href="/learn/tech-careers"
                className="group p-6 rounded-[8px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] editorial-card"
              >
                <span className="font-mono text-xs uppercase tracking-[0.08em] font-semibold text-[#527D9D] dark:text-[#7DAAC9] block mb-2">
                  Career Reflections
                </span>
                <h3 className="font-heading text-xl font-bold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] dark:group-hover:text-[#7DAAC9] transition-colors mb-2">
                  Tech Careers Roadmap
                </h3>
                <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] leading-[1.65]">
                  Honest lessons on escaping tutorial loops, structuring portfolios, and working remotely.
                </p>
              </Link>

              <Link
                href="/learn/build-projects"
                className="group p-6 rounded-[8px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] editorial-card"
              >
                <span className="font-mono text-xs uppercase tracking-[0.08em] font-semibold text-[#527D9D] dark:text-[#7DAAC9] block mb-2">
                  Hands-On Building
                </span>
                <h3 className="font-heading text-xl font-bold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] dark:group-hover:text-[#7DAAC9] transition-colors mb-2">
                  Project Guides &amp; Build Notes
                </h3>
                <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] leading-[1.65]">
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
