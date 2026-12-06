import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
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
    <div className="min-h-screen flex flex-col bg-[#F8F7F3] dark:bg-[#141412] text-[#252522] dark:text-[#F2EFE9] transition-colors">
      <ReadingProgressBar />
      <JsonLd data={[breadcrumbsSchema, articleSchema]} />
      <Navbar />

      <main className="flex-1">
        <header className="pt-10 sm:pt-14 pb-10 border-b border-[#E7E3DB] dark:border-[#2B2924] bg-[#FFFFFF] dark:bg-[#1B1A17]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-2 font-heading text-xs uppercase tracking-[0.08em] text-[#5E5B54] dark:text-[#B5B1A8] mb-6" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-[#252522] dark:hover:text-[#F2EFE9] transition-colors">Home</Link>
              <span>/</span>
              <Link href="/my-journey" className="hover:text-[#252522] dark:hover:text-[#F2EFE9] transition-colors">My Journey</Link>
            </nav>

            <div className="flex flex-wrap items-center gap-2 font-heading text-xs uppercase tracking-[0.1em] font-semibold mb-3">
              <span className="px-2.5 py-0.5 rounded-[3px] bg-[#EEEAE2] dark:bg-[#24221E] text-[#C87550]">
                {entry.track}
              </span>
              <span className="text-[#5E5B54] dark:text-[#B5B1A8]">
                {entry.theme} · {entry.date} · {entry.readTime}
              </span>
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-[#252522] dark:text-[#F2EFE9] leading-[1.14] mb-4">
              {entry.title}
            </h1>
            <p className="text-base sm:text-lg text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.7]">
              {entry.subtitle}
            </p>
          </div>
        </header>

        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-10 p-5 border border-[#E7E3DB] dark:border-[#2B2924] bg-[#FFFFFF] dark:bg-[#1B1A17] flex flex-wrap items-center gap-2">
            <span className="font-heading text-xs uppercase tracking-[0.08em] font-semibold text-[#5E5B54] dark:text-[#B5B1A8] mr-2">
              Stack &amp; Tools:
            </span>
            {entry.toolsUsed.map((tool) => (
              <span
                key={tool}
                className="text-xs font-medium px-2.5 py-1 rounded-[3px] bg-[#EEEAE2] dark:bg-[#24221E] text-[#252522] dark:text-[#F2EFE9]"
              >
                {tool}
              </span>
            ))}
          </div>

          <div className="space-y-10">
            {entry.sections.map((section, idx) => (
              <section key={section.heading} className="space-y-3 pb-8 border-b border-[#E7E3DB]/70 dark:border-[#2B2924]/70 last:border-b-0">
                <div className="flex items-center gap-3">
                  <span className="font-heading text-xs font-bold px-2 py-0.5 rounded-[3px] bg-[#EEEAE2] dark:bg-[#24221E] text-[#C87550]">
                    0{idx + 1}
                  </span>
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#252522] dark:text-[#F2EFE9]">
                    {section.heading}
                  </h2>
                </div>
                <p className="text-base sm:text-[17px] leading-[1.75] text-[#252522]/95 dark:text-[#F2EFE9]/95">
                  {renderInlineFormatting(section.body)}
                </p>
              </section>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-[#E7E3DB] dark:border-[#2B2924] flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/my-journey"
              className="font-heading text-xs font-semibold text-[#252522] dark:text-[#F2EFE9] hover:text-[#C87550]"
            >
              &larr; Back to My Journey
            </Link>
            <Link
              href={entry.sourceUrl}
              className="font-heading text-xs font-semibold text-[#5E5B54] dark:text-[#B5B1A8] hover:text-[#C87550]"
            >
              View in AI Hub Experiments &rarr;
            </Link>
          </div>

          {otherEntries.length > 0 && (
            <div className="mt-14 pt-10 border-t border-[#E7E3DB] dark:border-[#2B2924]">
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#252522] dark:text-[#F2EFE9] mb-5">
                More Notes From My Journey
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {otherEntries.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/my-journey/${item.slug}`}
                    className="group p-5 bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] hover:border-[#C87550] editorial-card"
                  >
                    <span className="font-heading text-[11px] uppercase tracking-[0.08em] font-semibold text-[#C87550] block mb-1">
                      {item.theme}
                    </span>
                    <h3 className="font-heading text-base font-bold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] transition-colors leading-snug">
                      {item.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </article>
      </main>

      <Footer />
    </div>
  );
}
