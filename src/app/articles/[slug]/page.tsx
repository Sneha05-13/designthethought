import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ArticleCard from "@/components/editorial/ArticleCard";
import NewsletterSignup from "@/components/editorial/NewsletterSignup";
import ReadingProgressBar from "@/components/editorial/ReadingProgressBar";
import JsonLd, { buildArticleSchema, buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import TopicClusterLinks from "@/components/seo/TopicClusterLinks";
import { buildPageMetadata } from "@/lib/seo";
import { renderInlineFormatting } from "@/components/learn/RichText";
import {
  editorialArticles,
  getArticleBySlug,
  getTechSubcategory,
} from "@/data/editorialArticles";
import { siteConfig } from "@/lib/siteConfig";

export async function generateStaticParams() {
  return editorialArticles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  const description = article.subtitle || article.excerpt;

  return buildPageMetadata({
    title: article.title,
    description,
    path: `/articles/${article.slug}`,
    type: "article",
    publishedTime: article.publishedDate,
    authors: [article.author.name],
    imageAlt: article.coverAlt || article.title,
  });
}

function renderFormattedText(text: string): React.ReactNode {
  return renderInlineFormatting(text);
}

export default async function ArticleDetailPage({
  params
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = article.relatedSlugs
    .map((s) => getArticleBySlug(s))
    .filter((a): a is typeof article => Boolean(a));

  const subcategory = getTechSubcategory(article);
  const subcategoryHref = `/tech-articles?category=${subcategory.id}#articles`;
  const canonicalUrl = `${siteConfig.url}/articles/${article.slug}`;
  const shareUrl = canonicalUrl;

  const articleSchema = buildArticleSchema({
    title: article.title,
    description: article.subtitle || article.excerpt,
    url: canonicalUrl,
    publishedAt: article.publishedDate,
    authorName: article.author.name,
    authorRole: article.author.role,
    category: subcategory.label,
    siteName: siteConfig.name,
    siteUrl: siteConfig.url,
  });

  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "Tech Articles", url: "/tech-articles" },
      { name: subcategory.label, url: subcategoryHref },
      { name: article.title, url: `/articles/${article.slug}` },
    ],
    siteConfig.url
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F3] dark:bg-[#141412] text-[#252522] dark:text-[#F2EFE9] transition-colors">
      <ReadingProgressBar />
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbsSchema} />

      <Navbar />

      <main className="flex-1">

        {/* Article Header */}
        <header className="pt-12 pb-10 border-b border-[#E7E3DB] dark:border-[#2B2924] bg-[#FFFFFF] dark:bg-[#1B1A17] transition-colors">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

            {/* Breadcrumb Navigation */}
            <nav className="flex flex-wrap items-center gap-2 text-xs font-heading tracking-[0.08em] uppercase font-medium text-[#5E5B54] dark:text-[#B5B1A8] mb-6" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-[#252522] dark:hover:text-[#F2EFE9] transition-colors">Home</Link>
              <span className="text-[#E7E3DB] dark:text-[#2B2924]">/</span>
              <Link href="/tech-articles" className="hover:text-[#252522] dark:hover:text-[#F2EFE9] transition-colors">
                Tech Articles
              </Link>
              <span className="text-[#E7E3DB] dark:text-[#2B2924]">/</span>
              <Link href={subcategoryHref} className="hover:text-[#C87550] transition-colors">
                {subcategory.label}
              </Link>
              <span className="text-[#E7E3DB] dark:text-[#2B2924]">/</span>
              <span className="text-[#5E5B54] dark:text-[#B5B1A8] truncate max-w-[220px]">{article.title}</span>
            </nav>

            {/* Category Badge */}
            <div className="mb-4">
              <Link
                href={subcategoryHref}
                className="inline-block text-[11px] font-heading uppercase tracking-[0.1em] font-semibold px-2.5 py-1 rounded-[3px] bg-[#EEEAE2] dark:bg-[#24221E] text-[#C87550] border border-[#E7E3DB] dark:border-[#2B2924] hover:border-[#C87550] transition-colors"
              >
                {subcategory.label}
              </Link>
            </div>

            {/* Main Title */}
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-tight text-[#252522] dark:text-[#F2EFE9] leading-[1.14] mb-5">
              {article.title}
            </h1>

            {/* Subtitle / Excerpt */}
            <p className="text-lg sm:text-xl text-[#5E5B54] dark:text-[#B5B1A8] leading-[1.68] mb-8 max-w-3xl">
              {article.subtitle}
            </p>

            {/* Metadata Bar */}
            <div className="pt-6 border-t border-[#E7E3DB] dark:border-[#2B2924] flex flex-wrap items-center justify-between gap-4 text-xs text-[#5E5B54] dark:text-[#B5B1A8]">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#252522] dark:bg-[#F2EFE9] text-[#F8F7F3] dark:text-[#141412] font-heading font-bold flex items-center justify-center text-sm">
                  {article.author.name.charAt(0)}
                </div>
                <div>
                  <p className="font-heading font-semibold text-[#252522] dark:text-[#F2EFE9] text-sm">{article.author.name}</p>
                  <p className="text-[#5E5B54] dark:text-[#B5B1A8] text-xs">{article.author.role}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 font-heading font-medium">
                <span>{article.publishedDate}</span>
                <span>·</span>
                <span>{article.readTime}</span>
              </div>
            </div>

            {/* Editorial Cover Visual */}
            <figure className="mt-8 border border-[#E7E3DB] dark:border-[#2B2924] bg-[#EEEAE2] dark:bg-[#24221E] overflow-hidden">
              <div className="relative aspect-[21/9] w-full">
                <Image
                  src={
                    article.categorySlug === "ai-tech"
                      ? "/images/editorial/ai-frontier.jpg"
                      : article.categorySlug === "startups-biz"
                      ? "/images/editorial/tech-workspace.jpg"
                      : "/images/editorial/web-engineering.jpg"
                  }
                  alt={article.coverAlt || article.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-4 py-2 text-xs text-[#5E5B54] dark:text-[#B5B1A8] bg-[#F8F7F3] dark:bg-[#141412] border-t border-[#E7E3DB] dark:border-[#2B2924]">
                {article.coverAlt}
              </figcaption>
            </figure>

          </div>
        </header>

        {/* Content Body */}
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">

          {/* Table of Contents */}
          {article.sections.length > 1 && (
            <div className="mb-12 p-6 bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924]">
              <h2 className="text-xs font-heading uppercase tracking-[0.08em] font-semibold text-[#5E5B54] dark:text-[#B5B1A8] mb-4 pb-2 border-b border-[#E7E3DB] dark:border-[#2B2924]">
                In This Article
              </h2>
              <ol className="space-y-2.5 text-sm">
                {article.sections.map((section, idx) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="group flex items-start gap-3 text-[#252522] dark:text-[#F2EFE9] hover:text-[#C87550] transition-colors font-medium"
                    >
                      <span className="font-heading text-xs text-[#C87550] font-semibold pt-0.5">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="leading-snug underline-offset-4 group-hover:underline">
                        {section.heading}
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Article Body */}
          <article className="max-w-none">
            {article.sections.map((section) => (
              <section key={section.id} id={section.id} className="mb-12 scroll-mt-24">

                <h2 className="font-heading text-2xl sm:text-[28px] font-bold text-[#252522] dark:text-[#F2EFE9] tracking-tight mb-5 pb-3 border-b border-[#E7E3DB] dark:border-[#2B2924]">
                  {section.heading}
                </h2>

                {section.body.map((p, pIdx) => (
                  <p key={pIdx} className="text-[#252522]/95 dark:text-[#F2EFE9]/95 text-base sm:text-[17px] leading-[1.75] font-normal mb-5">
                    {renderFormattedText(p)}
                  </p>
                ))}

                {section.list && (
                  <ul className="my-7 space-y-3 bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] p-6 list-none">
                    {section.list.map((item, lIdx) => (
                      <li key={lIdx} className="text-[#252522]/90 dark:text-[#F2EFE9]/90 text-base leading-relaxed flex items-start gap-3">
                        <span className="text-[#C87550] text-sm mt-1">•</span>
                        <span>{renderFormattedText(item)}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.table && (
                  <div className="my-8 overflow-x-auto border border-[#E7E3DB] dark:border-[#2B2924]">
                    {section.table.caption && (
                      <div className="px-5 py-2.5 bg-[#EEEAE2]/60 dark:bg-[#24221E] border-b border-[#E7E3DB] dark:border-[#2B2924] text-xs font-heading uppercase tracking-[0.08em] text-[#77746D] dark:text-[#A6A299]">
                        {section.table.caption}
                      </div>
                    )}
                    <table className="min-w-full divide-y divide-[#E7E3DB] dark:divide-[#2B2924] text-left text-sm">
                      <thead className="bg-[#EEEAE2]/50 dark:bg-[#24221E] text-xs font-heading uppercase tracking-[0.08em] text-[#252522] dark:text-[#F2EFE9]">
                        <tr>
                          {section.table.headers.map((h, i) => (
                            <th key={i} className="px-5 py-3 font-medium">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E7E3DB] dark:divide-[#2B2924] bg-[#FFFFFF] dark:bg-[#1B1A17]">
                        {section.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className={rIdx % 2 === 0 ? "bg-transparent" : "bg-[#F8F7F3]/50 dark:bg-[#141412]/40"}>
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className="px-5 py-3.5 text-[#252522]/90 dark:text-[#F2EFE9]/90 text-sm align-top leading-relaxed">
                                {renderFormattedText(cell)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {section.subsections && (
                  <div className="space-y-8 my-8">
                    {section.subsections.map((sub, sIdx) => (
                      <div key={sIdx} className="space-y-4">
                        <h3 className="font-heading text-xl sm:text-[24px] font-semibold text-[#252522] dark:text-[#F2EFE9] tracking-tight">
                          {sub.heading}
                        </h3>
                        {sub.body.map((p, pIdx) => (
                          <p key={pIdx} className="text-[#252522]/95 dark:text-[#F2EFE9]/95 text-base sm:text-[17px] leading-[1.75] font-normal mb-4">
                            {renderFormattedText(p)}
                          </p>
                        ))}
                        {sub.list && (
                          <ul className="my-4 space-y-2.5 bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] p-5 list-none">
                            {sub.list.map((item, lIdx) => (
                              <li key={lIdx} className="text-[#252522]/95 dark:text-[#F2EFE9]/95 text-sm leading-[1.65] flex items-start gap-2.5">
                                <span className="text-[#C87550] text-xs mt-1">•</span>
                                <span>{renderFormattedText(item)}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {section.quote && (
                  <blockquote className="my-8 pl-6 border-l-2 border-[#C87550] font-heading text-xl sm:text-2xl font-semibold text-[#252522] dark:text-[#F2EFE9] leading-snug">
                    &ldquo;{section.quote}&rdquo;
                  </blockquote>
                )}

                {section.callout && (
                  <div className="my-8 p-6 bg-[#EEEAE2]/60 dark:bg-[#1B1A17] border-l-2 border-[#C87550] border-r border-t border-b border-[#E7E3DB] dark:border-[#2B2924]">
                    <h3 className="text-xs font-heading uppercase tracking-[0.08em] font-semibold text-[#C87550] mb-2">
                      {section.callout.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#252522]/95 dark:text-[#F2EFE9]/95 leading-[1.7] mb-0">
                      {renderFormattedText(section.callout.text)}
                    </p>
                  </div>
                )}

              </section>
            ))}
          </article>

          {/* Frequently Asked Questions Section */}
          {article.faqs && article.faqs.length > 0 && (
            <section className="mt-14 mb-10 p-6 sm:p-8 bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924]">
              <div className="flex items-center gap-2.5 mb-6 pb-3 border-b border-[#E7E3DB] dark:border-[#2B2924]">
                <span className="w-2 h-2 rounded-full bg-[#C87550]" />
                <h2 className="font-heading text-2xl font-bold text-[#252522] dark:text-[#F2EFE9] tracking-tight">
                  Frequently Asked Questions
                </h2>
              </div>
              <div className="space-y-6">
                {article.faqs.map((faq, fIdx) => (
                  <div key={fIdx} className="pb-6 border-b border-[#E7E3DB] dark:border-[#2B2924] last:border-0 last:pb-0">
                    <h3 className="font-heading text-base font-semibold text-[#252522] dark:text-[#F2EFE9] mb-2">
                      {faq.question}
                    </h3>
                    <p className="text-[#5E5B54] dark:text-[#B5B1A8] text-base leading-[1.7]">
                      {renderFormattedText(faq.answer)}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Editorial & Affiliate Disclosure Notice */}
          <div className="mt-8 p-4 border border-[#E7E3DB] dark:border-[#2B2924] bg-[#EEEAE2]/60 dark:bg-[#1B1A17] text-xs text-[#5E5B54] dark:text-[#B5B1A8] leading-relaxed">
            <strong className="font-heading text-[#252522] dark:text-[#F2EFE9]">Colophon / Disclosure:</strong> Some references in our reporting may include independent affiliate partner links. If you acquire software through these links, our publication may receive a commission without cost to you. Read our full{" "}
            <Link href="/disclosure" className="font-heading font-semibold text-[#C87550] underline underline-offset-2">
              Affiliate Disclosure
            </Link>.
          </div>

          {/* Social Sharing & Story Navigation */}
          <div className="pt-8 border-t border-[#E7E3DB] dark:border-[#2B2924] flex flex-col sm:flex-row items-center justify-between gap-6 text-sm mt-10">

            <div className="flex items-center gap-3">
              <span className="text-[11px] font-heading font-semibold uppercase tracking-[0.08em] text-[#77746D] dark:text-[#A6A299]">
                Share Story:
              </span>
              <a
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(article.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-[4px] border border-[#E7E3DB] dark:border-[#2B2924] bg-[#FFFFFF] dark:bg-[#1B1A17] text-xs font-heading font-semibold text-[#252522] dark:text-[#F2EFE9] hover:border-[#C87550] hover:text-[#C87550] transition-colors"
              >
                X / Twitter
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-[4px] border border-[#E7E3DB] dark:border-[#2B2924] bg-[#FFFFFF] dark:bg-[#1B1A17] text-xs font-heading font-semibold text-[#252522] dark:text-[#F2EFE9] hover:border-[#C87550] hover:text-[#C87550] transition-colors"
              >
                LinkedIn
              </a>
            </div>

            <Link
              href={subcategoryHref}
              className="font-heading text-xs font-semibold uppercase tracking-[0.08em] text-[#252522] dark:text-[#F2EFE9] hover:text-[#C87550] transition-colors flex items-center gap-1.5"
            >
              <span>Back to {article.category} &rarr;</span>
            </Link>
          </div>

        </div>

        {/* Related Articles Section */}
        {relatedArticles.length > 0 && (
          <section className="py-16 bg-[#FFFFFF] dark:bg-[#1B1A17] border-t border-[#E7E3DB] dark:border-[#2B2924] transition-colors">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between mb-8 pb-3 border-b border-[#E7E3DB] dark:border-[#2B2924]">
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#C87550]" />
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#252522] dark:text-[#F2EFE9] tracking-tight">
                    Related Dispatches
                  </h2>
                </div>
                <span className="text-[11px] font-heading font-semibold uppercase tracking-[0.08em] text-[#77746D] dark:text-[#A6A299]">
                  Recommended Reading
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {relatedArticles.map((rel) => (
                  <ArticleCard key={rel.slug} article={rel} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Topic Cluster Connections */}
        <TopicClusterLinks currentPath={`/articles/${article.slug}`} />

        <NewsletterSignup />

      </main>

      <Footer />
    </div>
  );
}
