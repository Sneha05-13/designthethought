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
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#F4F9FD] dark:bg-[#0F1821] text-[#283D50] dark:text-[#EAF2F8] transition-colors">
      <ReadingProgressBar />
      <JsonLd data={[breadcrumbsSchema, articleSchema]} />
      <Navbar />

      <main className="flex-1 w-full">
        <header className="w-full bg-[#F4F9FD] dark:bg-[#0F1821] py-12 sm:py-16">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-10">
            <nav
              className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-[#687A89] dark:text-[#9BB0C2] mb-6"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="hover:text-[#527D9D] transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link href="/my-journey" className="hover:text-[#527D9D] transition-colors">
                My Journey
              </Link>
            </nav>

            <div className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] font-semibold mb-3">
              <span className="px-2.5 py-0.5 rounded-[4px] bg-[#E5F1FA] dark:bg-[#172837] text-[#527D9D] dark:text-[#7DAAC9]">
                {entry.track}
              </span>
              <span className="text-[#687A89] dark:text-[#9BB0C2]">
                {entry.theme} · {entry.date} · {entry.readTime}
              </span>
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-[#283D50] dark:text-[#EAF2F8] leading-[1.14] mb-4">
              {entry.title}
            </h1>
            <p className="text-base sm:text-lg text-[#687A89] dark:text-[#9BB0C2] leading-[1.7]">
              {entry.subtitle}
            </p>
          </div>
        </header>

        <article className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
            <div className="mb-10 p-5 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs uppercase tracking-[0.08em] font-semibold text-[#687A89] dark:text-[#9BB0C2] mr-2">
                Stack &amp; Tools:
              </span>
              {entry.toolsUsed.map((tool) => (
                <span
                  key={tool}
                  className="text-xs font-medium px-2.5 py-1 rounded-[4px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] text-[#283D50] dark:text-[#EAF2F8]"
                >
                  {tool}
                </span>
              ))}
            </div>

            <div className="space-y-10">
              {entry.sections.map((section, idx) => (
                <section
                  key={section.heading}
                  className="space-y-3 pb-8 border-b border-[#DCE8F1] dark:border-[#24384A] last:border-b-0"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-[4px] bg-[#E5F1FA] dark:bg-[#172837] text-[#527D9D] dark:text-[#7DAAC9]">
                      0{idx + 1}
                    </span>
                    <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#283D50] dark:text-[#EAF2F8]">
                      {section.heading}
                    </h2>
                  </div>
                  <p className="text-base sm:text-[17px] leading-[1.78] text-[#283D50]/95 dark:text-[#EAF2F8]/95">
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
                    className="group p-5 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] editorial-card flex flex-col justify-between"
                  >
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#687A89] group-hover:text-[#527D9D] dark:group-hover:text-[#7DAAC9] inline-flex items-center gap-1.5 mb-2 transition-colors">
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Previous Note</span>
                    </span>
                    <span className="font-heading text-base font-bold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] dark:group-hover:text-[#7DAAC9] transition-colors line-clamp-2">
                      {prevEntry.title}
                    </span>
                  </Link>
                ) : (
                  <div />
                )}

                {nextEntry ? (
                  <Link
                    href={`/my-journey/${nextEntry.slug}`}
                    className="group p-5 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] editorial-card flex flex-col justify-between sm:text-right sm:items-end"
                  >
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#687A89] group-hover:text-[#527D9D] dark:group-hover:text-[#7DAAC9] inline-flex items-center gap-1.5 mb-2 transition-colors">
                      <span>Next Note</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                    <span className="font-heading text-base font-bold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] dark:group-hover:text-[#7DAAC9] transition-colors line-clamp-2">
                      {nextEntry.title}
                    </span>
                  </Link>
                ) : (
                  <div />
                )}
              </nav>
            )}

            {/* Author & Publication Attribution */}
            <div className="mt-10 p-5 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#527D9D] dark:text-[#7DAAC9] font-semibold block mb-1">
                  Field Journal Colophon
                </span>
                <p className="text-xs sm:text-sm text-[#687A89] dark:text-[#9BB0C2] leading-relaxed">
                  Documented by{" "}
                  <Link href="/about" className="font-semibold text-[#283D50] dark:text-[#EAF2F8] underline underline-offset-2">
                    Design The Thought
                  </Link>{" "}
                  from hands-on building &amp; experiments. Follow weekly stories on{" "}
                  <a
                    href={siteConfig.mediumUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#527D9D] dark:text-[#7DAAC9] underline underline-offset-2"
                  >
                    Medium (@learnwithme24)
                  </a>
                  .
                </p>
              </div>
              <span className="font-mono text-[11px] text-[#687A89] shrink-0">
                Logged: {entry.date}
              </span>
            </div>

            <div className="mt-8 pt-8 border-t border-[#DCE8F1] dark:border-[#24384A] flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/my-journey"
                className="font-heading text-xs font-semibold text-[#283D50] dark:text-[#EAF2F8] hover:text-[#527D9D] dark:hover:text-[#7DAAC9]"
              >
                &larr; Back to My Journey
              </Link>
              <Link
                href={entry.sourceUrl}
                className="font-heading text-xs font-semibold text-[#687A89] dark:text-[#9BB0C2] hover:text-[#527D9D] dark:hover:text-[#7DAAC9]"
              >
                View in AI Hub Experiments &rarr;
              </Link>
            </div>

            {otherEntries.length > 0 && (
              <div className="mt-14 pt-10 border-t border-[#DCE8F1] dark:border-[#24384A]">
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-5">
                  More Notes From My Journey
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {otherEntries.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/my-journey/${item.slug}`}
                      className="group p-5 rounded-[8px] bg-[#F4F9FD] dark:bg-[#0F1821] border border-[#DCE8F1] dark:border-[#24384A] editorial-card"
                    >
                      <span className="font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#527D9D] dark:text-[#7DAAC9] block mb-1">
                        {item.theme}
                      </span>
                      <h3 className="font-heading text-base font-bold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] dark:group-hover:text-[#7DAAC9] transition-colors leading-snug">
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
