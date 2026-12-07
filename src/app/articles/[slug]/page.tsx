import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ArticleCard from "@/components/editorial/ArticleCard";
import NewsletterSignup from "@/components/editorial/NewsletterSignup";
import ReadingProgressBar from "@/components/editorial/ReadingProgressBar";
import ShareArticleBar from "@/components/editorial/ShareArticleBar";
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
  params,
}: {
  params: Promise<{ slug: string }>;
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
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#EAECF5] dark:bg-[#090C12] text-[#172033] dark:text-[#F5F6FA] transition-colors">
      <ReadingProgressBar />
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbsSchema} />

      <Navbar />

      <main className="flex-1 w-full px-3 sm:px-6 lg:px-8 pt-4 pb-8 space-y-8">
        {/* Rounded Blue-Grey Article Header */}
        <header className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[34px] border border-[#BDC7D8] dark:border-[#242C40] bg-[#D4DBE6] dark:bg-[#111622] px-6 sm:px-10 lg:px-12 py-10 sm:py-14 shadow-[0_18px_50px_-24px_rgba(22,30,52,0.14)] transition-colors">
          <div className="max-w-4xl mx-auto">
            {/* Breadcrumb Navigation */}
            <nav
              className="flex flex-wrap items-center gap-2 text-xs font-heading tracking-[0.08em] uppercase font-semibold text-[#4C566E] dark:text-[#9BA6BE] mb-6"
              aria-label="Breadcrumb"
            >
              <Link
                href="/"
                className="hover:text-[#2B4EFF] transition-colors"
              >
                Home
              </Link>
              <span className="text-[#AEB8CB] dark:text-[#2B354C]">/</span>
              <Link
                href="/tech-articles"
                className="hover:text-[#2B4EFF] transition-colors"
              >
                Tech Articles
              </Link>
              <span className="text-[#AEB8CB] dark:text-[#2B354C]">/</span>
              <Link
                href={subcategoryHref}
                className="hover:text-[#2B4EFF] dark:hover:text-[#5D7BFF] transition-colors"
              >
                {subcategory.label}
              </Link>
              <span className="text-[#AEB8CB] dark:text-[#2B354C]">/</span>
              <span className="text-[#4C566E] dark:text-[#9BA6BE] truncate max-w-[220px]">
                {article.title}
              </span>
            </nav>

            {/* Category Pill */}
            <div className="mb-4">
              <Link
                href={subcategoryHref}
                className="inline-flex items-center gap-1.5 text-[11px] font-heading uppercase tracking-[0.1em] font-bold px-3.5 py-1 rounded-full bg-white/65 dark:bg-[#192133] text-[#2B4EFF] dark:text-[#5D7BFF] border border-white/85 dark:border-[#2E3952] hover:border-[#2B4EFF] transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#2B4EFF]" />
                <span>{subcategory.label}</span>
              </Link>
            </div>

            {/* Main Title */}
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-[#172033] dark:text-[#F5F6FA] leading-[1.14] mb-5">
              {article.title}
            </h1>

            {/* Subtitle / Excerpt */}
            <p className="text-lg sm:text-xl text-[#3F4A61] dark:text-[#A9B3C9] leading-[1.68] mb-8 max-w-3xl">
              {article.subtitle}
            </p>

            {/* Metadata Bar */}
            <div className="pt-6 border-t border-[#B7C1D4] dark:border-[#273046] flex flex-wrap items-center justify-between gap-4 text-xs text-[#4C566E] dark:text-[#9BA6BE]">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#172033] dark:bg-[#F5F6FA] text-white dark:text-[#172033] font-heading font-bold flex items-center justify-center text-sm">
                  {article.author.name.charAt(0)}
                </div>
                <div>
                  <p className="font-heading font-semibold text-[#172033] dark:text-[#F5F6FA] text-sm">
                    {article.author.name}
                  </p>
                  <p className="text-[#4C566E] dark:text-[#9BA6BE] text-xs">
                    {article.author.role}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 font-heading font-semibold">
                <span>{article.publishedDate}</span>
                <span>·</span>
                <span>{article.readTime}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Comfortable Rounded Reading Panel */}
        <div className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#F5F7FB] dark:bg-[#131826] px-5 sm:px-10 py-10 sm:py-14 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)]">
          <div className="max-w-3xl mx-auto">
          {/* Table of Contents */}
          {article.sections.length > 1 && (
            <div className="mb-12 p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#151822] border border-[#DFE3EE] dark:border-[#252A3B]">
              <h2 className="text-xs font-heading uppercase tracking-[0.1em] font-bold text-[#5E6270] dark:text-[#9BA1B4] mb-4 pb-2.5 border-b border-[#DFE3EE] dark:border-[#252A3B]">
                In This Article
              </h2>
              <ol className="space-y-2.5 text-sm">
                {article.sections.map((section, idx) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="group flex items-start gap-3 text-[#161822] dark:text-[#F5F6FA] hover:text-[#2B4EFF] dark:hover:text-[#5D7BFF] transition-colors font-medium"
                    >
                      <span className="font-heading text-xs text-[#2B4EFF] dark:text-[#5D7BFF] font-bold pt-0.5">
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
                <h2 className="font-heading text-2xl sm:text-[28px] font-bold text-[#161822] dark:text-[#F5F6FA] tracking-tight mb-5 pb-3 border-b border-[#DFE3EE] dark:border-[#252A3B]">
                  {section.heading}
                </h2>

                {section.body.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-[#161822]/95 dark:text-[#F5F6FA]/95 text-base sm:text-[17px] leading-[1.78] font-normal mb-5"
                  >
                    {renderFormattedText(p)}
                  </p>
                ))}

                {section.list && (
                  <ul className="my-7 space-y-3 rounded-2xl bg-[#FFFFFF] dark:bg-[#151822] border border-[#DFE3EE] dark:border-[#252A3B] p-6 list-none">
                    {section.list.map((item, lIdx) => (
                      <li
                        key={lIdx}
                        className="text-[#161822]/90 dark:text-[#F5F6FA]/90 text-base leading-relaxed flex items-start gap-3"
                      >
                        <span className="text-[#2B4EFF] dark:text-[#5D7BFF] text-sm mt-1">•</span>
                        <span>{renderFormattedText(item)}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.table && (
                  <div className="my-8 overflow-x-auto rounded-2xl border border-[#DFE3EE] dark:border-[#252A3B]">
                    {section.table.caption && (
                      <div className="px-5 py-2.5 bg-[#ECEFF5]/80 dark:bg-[#1D2130] border-b border-[#DFE3EE] dark:border-[#252A3B] text-xs font-heading uppercase tracking-[0.08em] text-[#5E6270] dark:text-[#9BA1B4]">
                        {section.table.caption}
                      </div>
                    )}
                    <table className="min-w-full divide-y divide-[#DFE3EE] dark:divide-[#252A3B] text-left text-sm">
                      <thead className="bg-[#ECEFF5]/70 dark:bg-[#1D2130] text-xs font-heading uppercase tracking-[0.08em] text-[#161822] dark:text-[#F5F6FA]">
                        <tr>
                          {section.table.headers.map((h, i) => (
                            <th key={i} className="px-5 py-3 font-semibold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#DFE3EE] dark:divide-[#252A3B] bg-[#FFFFFF] dark:bg-[#151822]">
                        {section.table.rows.map((row, rIdx) => (
                          <tr
                            key={rIdx}
                            className={
                              rIdx % 2 === 0
                                ? "bg-transparent"
                                : "bg-[#F7F8FA]/70 dark:bg-[#0E1016]/40"
                            }
                          >
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className="px-5 py-3.5 text-[#161822]/90 dark:text-[#F5F6FA]/90 text-sm align-top leading-relaxed"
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

                {section.subsections && (
                  <div className="space-y-8 my-8">
                    {section.subsections.map((sub, sIdx) => (
                      <div key={sIdx} className="space-y-4">
                        <h3 className="font-heading text-xl sm:text-[24px] font-semibold text-[#161822] dark:text-[#F5F6FA] tracking-tight">
                          {sub.heading}
                        </h3>
                        {sub.body.map((p, pIdx) => (
                          <p
                            key={pIdx}
                            className="text-[#161822]/95 dark:text-[#F5F6FA]/95 text-base sm:text-[17px] leading-[1.78] font-normal mb-4"
                          >
                            {renderFormattedText(p)}
                          </p>
                        ))}
                        {sub.list && (
                          <ul className="my-4 space-y-2.5 rounded-2xl bg-[#FFFFFF] dark:bg-[#151822] border border-[#DFE3EE] dark:border-[#252A3B] p-5 list-none">
                            {sub.list.map((item, lIdx) => (
                              <li
                                key={lIdx}
                                className="text-[#161822]/95 dark:text-[#F5F6FA]/95 text-sm leading-[1.65] flex items-start gap-2.5"
                              >
                                <span className="text-[#2B4EFF] dark:text-[#5D7BFF] text-xs mt-1">
                                  •
                                </span>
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
                  <blockquote className="my-8 pl-6 border-l-2 border-[#2B4EFF] font-heading text-xl sm:text-2xl font-semibold text-[#161822] dark:text-[#F5F6FA] leading-snug">
                    &ldquo;{section.quote}&rdquo;
                  </blockquote>
                )}

                {section.callout && (
                  <div className="my-8 p-6 rounded-2xl bg-[#ECEFF5]/70 dark:bg-[#1D2130] border-l-4 border-l-[#2B4EFF] border border-[#DFE3EE] dark:border-[#252A3B]">
                    <h3 className="text-xs font-heading uppercase tracking-[0.1em] font-bold text-[#2B4EFF] dark:text-[#5D7BFF] mb-2">
                      {section.callout.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#161822]/95 dark:text-[#F5F6FA]/95 leading-[1.7] mb-0">
                      {renderFormattedText(section.callout.text)}
                    </p>
                  </div>
                )}
              </section>
            ))}
          </article>

          {/* Frequently Asked Questions Section */}
          {article.faqs && article.faqs.length > 0 && (
            <section className="mt-14 mb-10 p-6 sm:p-8 rounded-2xl bg-[#FFFFFF] dark:bg-[#151822] border border-[#DFE3EE] dark:border-[#252A3B]">
              <div className="flex items-center gap-2.5 mb-6 pb-3 border-b border-[#DFE3EE] dark:border-[#252A3B]">
                <span className="w-2 h-2 rounded-full bg-[#2B4EFF]" />
                <h2 className="font-heading text-2xl font-bold text-[#161822] dark:text-[#F5F6FA] tracking-tight">
                  Frequently Asked Questions
                </h2>
              </div>
              <div className="space-y-6">
                {article.faqs.map((faq, fIdx) => (
                  <div
                    key={fIdx}
                    className="pb-6 border-b border-[#DFE3EE] dark:border-[#252A3B] last:border-0 last:pb-0"
                  >
                    <h3 className="font-heading text-base font-semibold text-[#161822] dark:text-[#F5F6FA] mb-2">
                      {faq.question}
                    </h3>
                    <p className="text-[#5E6270] dark:text-[#9BA1B4] text-base leading-[1.7]">
                      {renderFormattedText(faq.answer)}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Editorial & Affiliate Disclosure Notice */}
          <div className="mt-8 p-4 rounded-xl border border-[#DFE3EE] dark:border-[#252A3B] bg-[#ECEFF5]/60 dark:bg-[#151822] text-xs text-[#5E6270] dark:text-[#9BA1B4] leading-relaxed">
            <strong className="font-heading text-[#161822] dark:text-[#F5F6FA]">
              Colophon / Disclosure:
            </strong>{" "}
            Some references in our reporting may include independent affiliate partner links. If you
            acquire software through these links, our publication may receive a commission without
            cost to you. Read our full{" "}
            <Link
              href="/disclosure"
              className="font-heading font-semibold text-[#2B4EFF] dark:text-[#5D7BFF] underline underline-offset-2"
            >
              Affiliate Disclosure
            </Link>
            .
          </div>

          {/* Social Sharing & Section Return */}
          <div className="pt-8 border-t border-[#DFE3EE] dark:border-[#252A3B] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm mt-10">
            <ShareArticleBar shareUrl={shareUrl} title={article.title} />

            <Link
              href={subcategoryHref}
              className="font-heading text-xs font-semibold uppercase tracking-[0.08em] text-[#161822] dark:text-[#F5F6FA] hover:text-[#2B4EFF] dark:hover:text-[#5D7BFF] transition-colors flex items-center gap-1.5"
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
                  className="group p-5 rounded-2xl border border-[#DFE3EE] dark:border-[#252A3B] bg-[#FFFFFF] dark:bg-[#151822] editorial-card flex flex-col justify-between"
                >
                  <span className="font-heading text-[11px] uppercase tracking-[0.1em] font-bold text-[#7C8191] group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] inline-flex items-center gap-1.5 mb-2 transition-colors">
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Previous Article</span>
                  </span>
                  <span className="font-heading text-base font-bold text-[#161822] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] transition-colors line-clamp-2">
                    {prevArticle.title}
                  </span>
                </Link>
              ) : (
                <div />
              )}

              {nextArticle ? (
                <Link
                  href={`/articles/${nextArticle.slug}`}
                  className="group p-5 rounded-2xl border border-[#DFE3EE] dark:border-[#252A3B] bg-[#FFFFFF] dark:bg-[#151822] editorial-card flex flex-col justify-between sm:text-right sm:items-end"
                >
                  <span className="font-heading text-[11px] uppercase tracking-[0.1em] font-bold text-[#7C8191] group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] inline-flex items-center gap-1.5 mb-2 transition-colors">
                    <span>Next Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                  <span className="font-heading text-base font-bold text-[#161822] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] transition-colors line-clamp-2">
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
          <section className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#C6D0E0] dark:border-[#232A3C] bg-[#D9E0EB] dark:bg-[#101521] p-6 sm:p-10 lg:p-12 shadow-[0_12px_40px_-24px_rgba(22,30,52,0.12)] transition-colors">
            <div>
              <div className="flex items-center justify-between mb-8 pb-3 border-b border-[#BCC7D9] dark:border-[#262F44]">
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#2B4EFF]" />
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#172033] dark:text-[#F5F6FA] tracking-tight">
                    Related Dispatches
                  </h2>
                </div>
                <span className="text-[11px] font-heading font-semibold uppercase tracking-[0.08em] text-[#535E75] dark:text-[#9BA6BE]">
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
