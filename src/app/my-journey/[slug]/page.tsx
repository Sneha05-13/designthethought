import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ReadingProgressBar from "@/components/editorial/ReadingProgressBar";
import JsonLd, { buildArticleSchema, buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { journeyEntries, getJourneyEntryBySlug } from "@/data/myJourneyData";
import { renderInlineFormatting } from "@/components/learn/RichText";
import { siteConfig } from "@/lib/siteConfig";

export async function generateStaticParams() {
  return journeyEntries.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getJourneyEntryBySlug(slug);
  if (!entry) return {};

  return buildPageMetadata({
    title: `${entry.title} (Journal Note)`,
    description: `${entry.track} — ${entry.subtitle}`,
    path: entry.sourceUrl,
    type: "article",
    publishedTime: entry.date,
    authors: [siteConfig.name],
  });
}

export default async function MyJourneyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getJourneyEntryBySlug(slug);
  if (!entry) notFound();

  const entryIndex = journeyEntries.findIndex((e) => e.slug === entry.slug);
  const prevEntry = entryIndex > 0 ? journeyEntries[entryIndex - 1] : null;
  const nextEntry =
    entryIndex >= 0 && entryIndex < journeyEntries.length - 1
      ? journeyEntries[entryIndex + 1]
      : null;

  const otherEntries = journeyEntries.filter((e) => e.slug !== entry.slug);

  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "My Journey", url: "/my-journey" },
      { name: entry.title, url: `/my-journey/${entry.slug}` },
    ],
    siteConfig.url
  );

  const articleSchema = buildArticleSchema({
    title: entry.title,
    description: entry.subtitle,
    url: `${siteConfig.url}${entry.sourceUrl}`,
    publishedAt: entry.date,
    authorName: siteConfig.name,
    category: entry.track,
    siteName: siteConfig.name,
    siteUrl: siteConfig.url,
  });

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#EAECF5] dark:bg-[#090C12] text-[#172033] dark:text-[#F5F6FA] transition-colors">
      <ReadingProgressBar />
      <JsonLd data={[breadcrumbsSchema, articleSchema]} />
      <Navbar />

      <main className="flex-1 w-full px-3 sm:px-6 lg:px-8 pt-4 pb-8 space-y-8">
        <header className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[34px] border border-[#BDC7D8] dark:border-[#242C40] bg-[#D4DBE6] dark:bg-[#111622] px-6 sm:px-10 lg:px-12 py-10 sm:py-14 shadow-[0_18px_50px_-24px_rgba(22,30,52,0.14)]">
          <div className="max-w-3xl mx-auto">
            <nav
              className="flex items-center gap-2 font-heading text-xs uppercase tracking-[0.08em] text-[#4C566E] dark:text-[#9BA6BE] mb-6"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="hover:text-[#2B4EFF] transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link href="/my-journey" className="hover:text-[#2B4EFF] transition-colors">
                My Journey
              </Link>
            </nav>

            <div className="flex flex-wrap items-center gap-2 font-heading text-xs uppercase tracking-[0.1em] font-semibold mb-3">
              <span className="px-3 py-1 rounded-full bg-white/60 dark:bg-[#1D2538] text-[#2B4EFF] dark:text-[#5D7BFF]">
                {entry.track}
              </span>
              <span className="text-[#4C566E] dark:text-[#9BA6BE]">
                {entry.theme} · {entry.date} · {entry.readTime}
              </span>
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-[#172033] dark:text-[#F5F6FA] leading-[1.14] mb-4">
              {entry.title}
            </h1>
            <p className="text-base sm:text-lg text-[#3F4A61] dark:text-[#A9B3C9] leading-[1.7]">
              {entry.subtitle}
            </p>
          </div>
        </header>

        <article className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#F5F7FB] dark:bg-[#131826] px-6 sm:px-10 py-10 sm:py-12 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)]">
          <div className="max-w-3xl mx-auto">
            <div className="mb-10 p-5 rounded-2xl border border-[#DFE3EE] dark:border-[#252A3B] bg-[#FFFFFF] dark:bg-[#151822] flex flex-wrap items-center gap-2">
              <span className="font-heading text-xs uppercase tracking-[0.08em] font-semibold text-[#5E6270] dark:text-[#9BA1B4] mr-2">
                Stack &amp; Tools:
              </span>
              {entry.toolsUsed.map((tool) => (
                <span
                  key={tool}
                  className="text-xs font-medium px-2.5 py-1 rounded-full bg-[#ECEFF5] dark:bg-[#1D2130] text-[#161822] dark:text-[#F5F6FA]"
                >
                  {tool}
                </span>
              ))}
            </div>

            <div className="space-y-10">
              {entry.sections.map((section, idx) => (
                <section
                  key={section.heading}
                  className="space-y-3 pb-8 border-b border-[#DFE3EE]/70 dark:border-[#252A3B]/70 last:border-b-0"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-heading text-xs font-bold px-2.5 py-1 rounded-full bg-[#ECEFF5] dark:bg-[#1D2130] text-[#2B4EFF] dark:text-[#5D7BFF]">
                      0{idx + 1}
                    </span>
                    <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#161822] dark:text-[#F5F6FA]">
                      {section.heading}
                    </h2>
                  </div>
                  <p className="text-base sm:text-[17px] leading-[1.78] text-[#161822]/95 dark:text-[#F5F6FA]/95">
                    {renderInlineFormatting(section.body)}
                  </p>
                </section>
              ))}
            </div>

            {/* Prev / Next Journey Entry Navigation */}
            {(prevEntry || nextEntry) && (
              <nav
                aria-label="Journal chapter navigation"
                className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {prevEntry ? (
                  <Link
                    href={`/my-journey/${prevEntry.slug}`}
                    className="group p-5 rounded-2xl border border-[#DFE3EE] dark:border-[#252A3B] bg-[#FFFFFF] dark:bg-[#151822] editorial-card flex flex-col justify-between"
                  >
                    <span className="font-heading text-[11px] uppercase tracking-[0.1em] font-bold text-[#7C8191] group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] inline-flex items-center gap-1.5 mb-2 transition-colors">
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Previous Note</span>
                    </span>
                    <span className="font-heading text-base font-bold text-[#161822] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] transition-colors line-clamp-2">
                      {prevEntry.title}
                    </span>
                  </Link>
                ) : (
                  <div />
                )}

                {nextEntry ? (
                  <Link
                    href={`/my-journey/${nextEntry.slug}`}
                    className="group p-5 rounded-2xl border border-[#DFE3EE] dark:border-[#252A3B] bg-[#FFFFFF] dark:bg-[#151822] editorial-card flex flex-col justify-between sm:text-right sm:items-end"
                  >
                    <span className="font-heading text-[11px] uppercase tracking-[0.1em] font-bold text-[#7C8191] group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] inline-flex items-center gap-1.5 mb-2 transition-colors">
                      <span>Next Note</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                    <span className="font-heading text-base font-bold text-[#161822] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] transition-colors line-clamp-2">
                      {nextEntry.title}
                    </span>
                  </Link>
                ) : (
                  <div />
                )}
              </nav>
            )}

            <div className="mt-10 pt-8 border-t border-[#DFE3EE] dark:border-[#252A3B] flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/my-journey"
                className="font-heading text-xs font-semibold text-[#161822] dark:text-[#F5F6FA] hover:text-[#2B4EFF] dark:hover:text-[#5D7BFF]"
              >
                &larr; Back to My Journey
              </Link>
              <Link
                href={entry.sourceUrl}
                className="font-heading text-xs font-semibold text-[#5E6270] dark:text-[#9BA1B4] hover:text-[#2B4EFF] dark:hover:text-[#5D7BFF]"
              >
                View in AI Hub Experiments &rarr;
              </Link>
            </div>

            {otherEntries.length > 0 && (
              <div className="mt-14 pt-10 border-t border-[#DFE3EE] dark:border-[#252A3B]">
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#161822] dark:text-[#F5F6FA] mb-5">
                  More Notes From My Journey
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {otherEntries.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/my-journey/${item.slug}`}
                      className="group p-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#151822] border border-[#DFE3EE] dark:border-[#252A3B] editorial-card"
                    >
                      <span className="font-heading text-[11px] uppercase tracking-[0.08em] font-semibold text-[#2B4EFF] dark:text-[#5D7BFF] block mb-1">
                        {item.theme}
                      </span>
                      <h3 className="font-heading text-base font-bold text-[#161822] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] transition-colors leading-snug">
                        {item.title}
                      </h3>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
