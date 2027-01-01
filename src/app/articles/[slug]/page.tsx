import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ArticleCard from "@/components/editorial/ArticleCard";
import ReadingProgressBar from "@/components/editorial/ReadingProgressBar";
import ShareArticleBar from "@/components/editorial/ShareArticleBar";
import JsonLd, {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
} from "@/components/seo/JsonLd";
import TopicClusterLinks from "@/components/seo/TopicClusterLinks";
import { buildPageMetadata } from "@/lib/seo";
import { renderInlineFormatting } from "@/components/learn/RichText";
import {
  ArticleCodeBlock,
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
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  const description = article.metaDescription || article.subtitle || article.excerpt;
  const imageUrl = article.coverImage ? `${siteConfig.url}${article.coverImage}` : undefined;

  return buildPageMetadata({
    title: article.seoTitle || article.title,
    description,
    path: `/articles/${article.slug}`,
    type: "article",
    publishedTime: article.publishedDate,
    modifiedTime: article.updatedDate || article.publishedDate,
    authors: [article.author.name],
    imageUrl,
    imageAlt: article.coverAlt || article.title,
  });
}

function renderFormattedText(text: string): React.ReactNode {
  return renderInlineFormatting(text);
}

function renderCodeBlock(block: ArticleCodeBlock) {
  return (
    <div className="my-7 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] overflow-hidden bg-[#15212C] text-[#EAF2F8]">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-[#24384A] bg-[#0F1821] text-[11px] font-mono uppercase tracking-[0.08em] text-[#9BB0C2]">
        <span className="font-bold text-[#7DAAC9]">{block.language}</span>
        {block.caption && <span>{block.caption}</span>}
      </div>
      <pre className="p-4 sm:p-5 overflow-x-auto text-xs sm:text-sm font-mono leading-[1.65] text-[#EAF2F8]">
        <code>{block.code}</code>
      </pre>
      {block.output && (
        <div className="border-t border-[#24384A] bg-[#0F1821]/85 px-4 sm:px-5 py-3.5">
          <span className="block text-[10px] font-mono uppercase tracking-[0.1em] font-semibold text-[#7DAAC9] mb-1.5">
            Expected Output
          </span>
          <pre className="overflow-x-auto text-xs sm:text-[13px] font-mono leading-[1.6] text-[#DCE8F1]">
            <code>{block.output}</code>
          </pre>
        </div>
      )}
    </div>
  );
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const articleIndex = editorialArticles.findIndex((a) => a.slug === slug);
  const prevArticle = articleIndex > 0 ? editorialArticles[articleIndex - 1] : null;
  const nextArticle =
    articleIndex >= 0 && articleIndex < editorialArticles.length - 1
      ? editorialArticles[articleIndex + 1]
      : null;

  const relatedArticles = article.relatedSlugs
    .map((s) => getArticleBySlug(s))
    .filter((a): a is typeof article => Boolean(a));

  const subcategory = getTechSubcategory(article);
  const subcategoryHref = `/category/${subcategory.id}`;
  const canonicalUrl = `${siteConfig.url}/articles/${article.slug}`;
  const shareUrl = canonicalUrl;
  const articleImageUrl = article.coverImage
    ? `${siteConfig.url}${article.coverImage}`
    : undefined;

  const articleSchema = buildArticleSchema({
    title: article.title,
    description: article.metaDescription || article.subtitle || article.excerpt,
    url: canonicalUrl,
    publishedAt: article.publishedDate,
    modifiedAt: article.updatedDate || article.publishedDate,
    authorName: article.author.name,
    authorRole: article.author.role,
    category: subcategory.label,
    siteName: siteConfig.name,
    siteUrl: siteConfig.url,
    imageUrl: articleImageUrl,
  });

  const faqSchema =
    article.faqs && article.faqs.length > 0 ? buildFaqSchema(article.faqs) : null;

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
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#F4F9FD] dark:bg-[#0F1821] text-[#283D50] dark:text-[#EAF2F8] transition-colors">
      <ReadingProgressBar />
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbsSchema} />
      {faqSchema && <JsonLd data={faqSchema} />}

      <Navbar />

      <main className="flex-1 w-full">
        {/* Editorial Article Header */}
        <header className="w-full bg-[#F4F9FD] dark:bg-[#0F1821] py-12 sm:py-16 transition-colors">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-10">
            {/* Breadcrumb Navigation */}
            <nav
              className="flex flex-wrap items-center gap-2 text-xs font-mono tracking-[0.08em] uppercase font-semibold text-[#687A89] dark:text-[#9BB0C2] mb-6"
              aria-label="Breadcrumb"
            >
              <Link
                href="/"
                className="hover:text-[#527D9D] transition-colors"
              >
                Home
              </Link>
              <span className="text-[#A9CCE5] dark:text-[#33536D]">/</span>
              <Link
                href="/tech-articles"
                className="hover:text-[#527D9D] transition-colors"
              >
                Tech Articles
              </Link>
              <span className="text-[#A9CCE5] dark:text-[#33536D]">/</span>
              <Link
                href={subcategoryHref}
                className="hover:text-[#527D9D] dark:hover:text-[#7DAAC9] transition-colors"
              >
                {subcategory.label}
              </Link>
              <span className="text-[#A9CCE5] dark:text-[#33536D]">/</span>
              <span className="text-[#687A89] dark:text-[#9BB0C2] truncate max-w-[220px]">
                {article.title}
              </span>
            </nav>

            {/* Category Tag */}
            <div className="mb-4">
              <Link
                href={subcategoryHref}
                className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.1em] font-bold px-2.5 py-0.5 rounded-[4px] bg-[#E5F1FA] dark:bg-[#172837] text-[#527D9D] dark:text-[#7DAAC9] border border-[#DCE8F1] dark:border-[#24384A] hover:border-[#A9CCE5] transition-colors"
              >
                <span>{subcategory.label}</span>
              </Link>
            </div>

            {/* Main Title */}
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-[#283D50] dark:text-[#EAF2F8] leading-[1.15] mb-5">
              {article.title}
            </h1>

            {/* Subtitle / Excerpt */}
            <p className="text-lg sm:text-xl text-[#687A89] dark:text-[#9BB0C2] leading-[1.68] mb-8 max-w-3xl">
              {article.subtitle}
            </p>

            {/* Metadata Bar */}
            <div className="pt-6 border-t border-[#DCE8F1] dark:border-[#24384A] flex flex-wrap items-center justify-between gap-4 text-xs text-[#687A89] dark:text-[#9BB0C2]">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-[6px] bg-[#283D50] dark:bg-[#527D9D] text-white font-heading font-bold flex items-center justify-center text-sm">
                  {article.author.name.charAt(0)}
                </div>
                <div>
                  <p className="font-heading font-semibold text-[#283D50] dark:text-[#EAF2F8] text-sm">
                    {article.author.name}
                  </p>
                  <p className="text-[#687A89] dark:text-[#9BB0C2] text-xs">
                    {article.author.role}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 font-mono font-semibold">
                <span>{article.publishedDate}</span>
                {article.updatedDate && (
                  <>
                    <span>·</span>
                    <span>Updated {article.updatedDate}</span>
                  </>
                )}
                <span>·</span>
                <span>{article.readTime}</span>
              </div>
            </div>

            {article.coverImage && (
              <figure className="mt-8 overflow-hidden rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C]">
                <Image
                  src={article.coverImage}
                  alt={article.coverAlt}
                  width={1200}
                  height={675}
                  priority
                  className="w-full h-auto object-cover"
                />
              </figure>
            )}
          </div>
        </header>

        {/* Comfortable Long-Form Reading Band */}
        <div className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
          {/* Table of Contents */}
          {article.sections.length > 1 && (
            <div className="mb-12 p-6 rounded-[8px] bg-[#F4F9FD] dark:bg-[#0F1821] border border-[#DCE8F1] dark:border-[#24384A]">
              <h2 className="text-xs font-mono uppercase tracking-[0.1em] font-bold text-[#527D9D] dark:text-[#7DAAC9] mb-4 pb-2.5 border-b border-[#DCE8F1] dark:border-[#24384A]">
                In This Article
              </h2>
              <ol className="space-y-2.5 text-sm">
                {article.sections.map((section, idx) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="group flex items-start gap-3 text-[#283D50] dark:text-[#EAF2F8] hover:text-[#527D9D] dark:hover:text-[#7DAAC9] transition-colors font-medium"
                    >
                      <span className="font-mono text-xs text-[#527D9D] dark:text-[#7DAAC9] font-bold pt-0.5">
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
                <h2 className="font-heading text-2xl sm:text-[28px] font-bold text-[#283D50] dark:text-[#EAF2F8] tracking-tight mb-5 pb-3 border-b border-[#DCE8F1] dark:border-[#24384A]">
                  {section.heading}
                </h2>

                {section.body.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-[#283D50]/95 dark:text-[#EAF2F8]/95 text-base sm:text-[17px] leading-[1.8] font-normal mb-5"
                  >
                    {renderFormattedText(p)}
                  </p>
                ))}

                {section.list && (
                  <ul className="my-7 space-y-3 rounded-[8px] bg-[#F4F9FD] dark:bg-[#0F1821] border border-[#DCE8F1] dark:border-[#24384A] p-6 list-none">
                    {section.list.map((item, lIdx) => (
                      <li
                        key={lIdx}
                        className="text-[#283D50]/90 dark:text-[#EAF2F8]/90 text-base leading-relaxed flex items-start gap-3"
                      >
                        <span className="text-[#527D9D] dark:text-[#7DAAC9] text-sm mt-1">•</span>
                        <span>{renderFormattedText(item)}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.table && (
                  <div className="my-8 overflow-x-auto rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A]">
                    {section.table.caption && (
                      <div className="px-5 py-2.5 bg-[#EAF3FA] dark:bg-[#13222F] border-b border-[#DCE8F1] dark:border-[#24384A] text-xs font-mono uppercase tracking-[0.08em] text-[#687A89] dark:text-[#9BB0C2]">
                        {section.table.caption}
                      </div>
                    )}
                    <table className="min-w-full divide-y divide-[#DCE8F1] dark:divide-[#24384A] text-left text-sm">
                      <thead className="bg-[#EAF3FA] dark:bg-[#13222F] text-xs font-heading uppercase tracking-[0.08em] text-[#283D50] dark:text-[#EAF2F8]">
                        <tr>
                          {section.table.headers.map((h, i) => (
                            <th key={i} className="px-5 py-3 font-semibold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#DCE8F1] dark:divide-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C]">
                        {section.table.rows.map((row, rIdx) => (
                          <tr
                            key={rIdx}
                            className={
                              rIdx % 2 === 0
                                ? "bg-transparent"
                                : "bg-[#F4F9FD] dark:bg-[#0F1821]/50"
                            }
                          >
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className="px-5 py-3.5 text-[#283D50]/90 dark:text-[#EAF2F8]/90 text-sm align-top leading-relaxed"
                              >
                                {renderFormattedText(cell)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {section.codeBlock && renderCodeBlock(section.codeBlock)}

                {section.subsections && (
                  <div className="space-y-8 my-8">
                    {section.subsections.map((sub, sIdx) => (
                      <div key={sIdx} className="space-y-4">
                        <h3 className="font-heading text-xl sm:text-[24px] font-semibold text-[#283D50] dark:text-[#EAF2F8] tracking-tight">
                          {sub.heading}
                        </h3>
                        {sub.body.map((p, pIdx) => (
                          <p
                            key={pIdx}
                            className="text-[#283D50]/95 dark:text-[#EAF2F8]/95 text-base sm:text-[17px] leading-[1.8] font-normal mb-4"
                          >
                            {renderFormattedText(p)}
                          </p>
                        ))}
                        {sub.list && (
                          <ul className="my-4 space-y-2.5 rounded-[8px] bg-[#F4F9FD] dark:bg-[#0F1821] border border-[#DCE8F1] dark:border-[#24384A] p-5 list-none">
                            {sub.list.map((item, lIdx) => (
                              <li
                                key={lIdx}
                                className="text-[#283D50]/95 dark:text-[#EAF2F8]/95 text-sm leading-[1.65] flex items-start gap-2.5"
                              >
                                <span className="text-[#527D9D] dark:text-[#7DAAC9] text-xs mt-1">
                                  •
                                </span>
                                <span>{renderFormattedText(item)}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                        {sub.codeBlock && renderCodeBlock(sub.codeBlock)}
                      </div>
                    ))}
                  </div>
                )}

                {section.quote && (
                  <blockquote className="my-8 pl-6 border-l-2 border-[#527D9D] font-heading text-xl sm:text-2xl font-semibold text-[#283D50] dark:text-[#EAF2F8] leading-snug">
                    &ldquo;{section.quote}&rdquo;
                  </blockquote>
                )}

                {section.callout && (
                  <div className="my-8 p-6 rounded-[8px] bg-[#E5F1FA] dark:bg-[#172837] border-l-4 border-l-[#527D9D] border border-[#DCE8F1] dark:border-[#24384A]">
                    <h3 className="text-xs font-mono uppercase tracking-[0.1em] font-bold text-[#527D9D] dark:text-[#7DAAC9] mb-2">
                      {section.callout.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#283D50]/95 dark:text-[#EAF2F8]/95 leading-[1.7] mb-0">
                      {renderFormattedText(section.callout.text)}
                    </p>
                  </div>
                )}
              </section>
            ))}
          </article>

          {/* Frequently Asked Questions Section */}
          {article.faqs && article.faqs.length > 0 && (
            <section className="mt-14 mb-10 p-6 sm:p-8 rounded-[8px] bg-[#F4F9FD] dark:bg-[#0F1821] border border-[#DCE8F1] dark:border-[#24384A]">
              <div className="flex items-center gap-2.5 mb-6 pb-3 border-b border-[#DCE8F1] dark:border-[#24384A]">
                <h2 className="font-heading text-2xl font-bold text-[#283D50] dark:text-[#EAF2F8] tracking-tight">
                  Frequently Asked Questions
                </h2>
              </div>
              <div className="space-y-6">
                {article.faqs.map((faq, fIdx) => (
                  <div
                    key={fIdx}
                    className="pb-6 border-b border-[#DCE8F1] dark:border-[#24384A] last:border-0 last:pb-0"
                  >
                    <h3 className="font-heading text-base font-semibold text-[#283D50] dark:text-[#EAF2F8] mb-2">
                      {faq.question}
                    </h3>
                    <p className="text-[#687A89] dark:text-[#9BB0C2] text-base leading-[1.7]">
                      {renderFormattedText(faq.answer)}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Author Identity & Publication Colophon */}
          <div className="mt-8 p-5 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] font-semibold text-[#527D9D] dark:text-[#7DAAC9] block mb-1">
                About the Publisher
              </span>
              <p className="text-xs sm:text-sm text-[#687A89] dark:text-[#9BB0C2] leading-relaxed">
                Written by{" "}
                <Link href="/about" className="font-semibold text-[#283D50] dark:text-[#EAF2F8] underline underline-offset-2">
                  {article.author.name}
                </Link>{" "}
                ({article.author.role}). Explore our editorial standards or follow{" "}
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
              Published {article.publishedDate}
            </span>
          </div>

          {/* Social Sharing & Section Return */}
          <div className="pt-8 border-t border-[#DCE8F1] dark:border-[#24384A] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm mt-10">
            <ShareArticleBar shareUrl={shareUrl} title={article.title} />

            <Link
              href={subcategoryHref}
              className="font-heading text-xs font-semibold uppercase tracking-[0.08em] text-[#283D50] dark:text-[#EAF2F8] hover:text-[#527D9D] dark:hover:text-[#7DAAC9] transition-colors flex items-center gap-1.5"
            >
              <span>Back to {article.category} &rarr;</span>
            </Link>
          </div>

          {/* Previous / Next Article Navigation */}
          {(prevArticle || nextArticle) && (
            <nav
              aria-label="Article navigation"
              className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {prevArticle ? (
                <Link
                  href={`/articles/${prevArticle.slug}`}
                  className="group p-5 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] editorial-card flex flex-col justify-between"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#687A89] group-hover:text-[#527D9D] dark:group-hover:text-[#7DAAC9] inline-flex items-center gap-1.5 mb-2 transition-colors">
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Previous Article</span>
                  </span>
                  <span className="font-heading text-base font-bold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] dark:group-hover:text-[#7DAAC9] transition-colors line-clamp-2">
                    {prevArticle.title}
                  </span>
                </Link>
              ) : (
                <div />
              )}

              {nextArticle ? (
                <Link
                  href={`/articles/${nextArticle.slug}`}
                  className="group p-5 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] editorial-card flex flex-col justify-between sm:text-right sm:items-end"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#687A89] group-hover:text-[#527D9D] dark:group-hover:text-[#7DAAC9] inline-flex items-center gap-1.5 mb-2 transition-colors">
                    <span>Next Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                  <span className="font-heading text-base font-bold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] dark:group-hover:text-[#7DAAC9] transition-colors line-clamp-2">
                    {nextArticle.title}
                  </span>
                </Link>
              ) : (
                <div />
              )}
            </nav>
          )}
          </div>
        </div>

        {/* Related Articles Section */}
        {relatedArticles.length > 0 && (
          <section className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#EAF3FA] dark:bg-[#13222F] transition-colors">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
              <div className="flex items-center justify-between mb-8 pb-3 border-b border-[#DCE8F1] dark:border-[#24384A]">
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#283D50] dark:text-[#EAF2F8] tracking-tight">
                  Related Dispatches
                </h2>
                <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.08em] text-[#687A89] dark:text-[#9BB0C2]">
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
      </main>

      <Footer />
    </div>
  );
}
