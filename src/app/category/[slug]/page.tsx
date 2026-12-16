import React from "react";
import { notFound, permanentRedirect } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ArticleCard from "@/components/editorial/ArticleCard";
import MediumFeedSection from "@/components/medium/MediumFeedSection";
import NewsletterSignup from "@/components/editorial/NewsletterSignup";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import { CATEGORY_SEO_META } from "@/data/seoStrategy";
import {
  TECH_ARTICLE_SUBCATEGORIES,
  getArticlesByTechSubcategory,
  type TechArticleSubcategoryId,
} from "@/data/editorialArticles";
import {
  fetchMediumArticles,
  filterMediumArticlesByTechCategory,
} from "@/lib/mediumRss";

export const revalidate = 900;

export async function generateStaticParams() {
  return [
    { slug: "ai-tech" },
    { slug: "startups-biz" },
    { slug: "design-growth" },
  ];
}

function isTechCategorySlug(slug: string): slug is TechArticleSubcategoryId {
  return slug === "ai-tech" || slug === "startups-biz" || slug === "design-growth";
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  if (!isTechCategorySlug(slug)) {
    return {};
  }

  const seoMeta = CATEGORY_SEO_META[slug];
  return buildPageMetadata({
    title: seoMeta.seoTitle,
    description: seoMeta.seoDescription,
    path: `/category/${slug}`,
  });
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (slug === "tech-ai") {
    permanentRedirect("/category/ai-tech");
  }
  if (slug === "biz" || slug === "learn-grow" || slug === "career") {
    permanentRedirect("/category/startups-biz");
  }
  if (slug === "design" || slug === "education") {
    permanentRedirect("/category/design-growth");
  }

  if (!isTechCategorySlug(slug)) {
    notFound();
  }

  const categoryMeta = TECH_ARTICLE_SUBCATEGORIES.find((c) => c.id === slug);
  const seoMeta = CATEGORY_SEO_META[slug];
  if (!categoryMeta || !seoMeta) {
    notFound();
  }

  const articles = getArticlesByTechSubcategory(slug);
  const mediumFeed = await fetchMediumArticles();
  const mediumCategoryPosts = filterMediumArticlesByTechCategory(mediumFeed.posts, slug);

  const canonicalUrl = siteConfig.getCanonicalUrl(`/category/${slug}`);
  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "Tech Articles", url: "/tech-articles" },
      { name: categoryMeta.label, url: `/category/${slug}` },
    ],
    siteConfig.url
  );

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: seoMeta.headline,
    description: seoMeta.seoDescription,
    url: canonicalUrl,
    inLanguage: "en",
    isPartOf: {
      "@id": `${siteConfig.url}/#website`,
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: articles.map((article, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: siteConfig.getCanonicalUrl(`/articles/${article.slug}`),
        name: article.title,
      })),
    },
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#F4F9FD] dark:bg-[#0F1821] text-[#283D50] dark:text-[#EAF2F8] transition-colors">
      <JsonLd data={[breadcrumbsSchema, collectionSchema]} />
      <Navbar />

      <main className="flex-1 w-full">
        {/* Category Hero & Editorial Introduction */}
        <section className="w-full bg-[#F4F9FD] dark:bg-[#0F1821] py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <nav
              className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-[#687A89] dark:text-[#9BB0C2] mb-6"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="hover:text-[#527D9D] transition-colors">
                Home
              </Link>
              <span className="text-[#A9CCE5]">/</span>
              <Link href="/tech-articles" className="hover:text-[#527D9D] transition-colors">
                Tech Articles
              </Link>
              <span className="text-[#A9CCE5]">/</span>
              <span className="text-[#283D50] dark:text-[#EAF2F8] font-bold">
                {categoryMeta.label}
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-8">
                <span className="inline-block font-mono text-[11px] uppercase tracking-[0.14em] text-[#527D9D] dark:text-[#7DAAC9] font-semibold mb-3">
                  {categoryMeta.eyebrow} · Editorial Desk
                </span>
                <h1 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-[-0.025em] text-[#283D50] dark:text-[#EAF2F8] leading-[1.1] mb-5">
                  {seoMeta.headline}
                </h1>
                <div className="space-y-4 text-base sm:text-[17px] text-[#687A89] dark:text-[#9BB0C2] leading-[1.72] max-w-3xl">
                  {seoMeta.introParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <aside className="lg:col-span-4 rounded-[8px] bg-[#EAF3FA] dark:bg-[#13222F] border border-[#DCE8F1] dark:border-[#24384A] border-t-4 border-t-[#527D9D] p-6">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold text-[#527D9D] dark:text-[#7DAAC9] block pb-3 mb-4 border-b border-[#DCE8F1] dark:border-[#24384A]">
                  Desk Scope &amp; Navigation
                </span>
                <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] leading-[1.65] mb-4">
                  {categoryMeta.description}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {categoryMeta.topics.map((topic) => (
                    <span
                      key={topic}
                      className="text-xs font-medium px-2.5 py-0.5 rounded-[4px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] text-[#283D50] dark:text-[#EAF2F8]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
                <Link
                  href="/tech-articles"
                  className="font-heading text-xs font-bold text-[#527D9D] dark:text-[#7DAAC9] hover:underline inline-flex items-center gap-1"
                >
                  <span>&larr; All Tech Articles Desks</span>
                </Link>
              </aside>
            </div>
          </div>
        </section>

        {/* Subtopics & Contextual Internal Links */}
        <section className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
            <div className="pb-4 mb-8 border-b border-[#DCE8F1] dark:border-[#24384A]">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#527D9D] dark:text-[#7DAAC9] font-semibold block mb-1">
                Key Subtopics
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#283D50] dark:text-[#EAF2F8]">
                Core Focus Areas &amp; Recommended Entry Points
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {seoMeta.subtopics.map((subtopic) => (
                <Link
                  key={subtopic.title}
                  href={subtopic.href}
                  className="group p-6 rounded-[8px] bg-[#F4F9FD] dark:bg-[#0F1821] border border-[#DCE8F1] dark:border-[#24384A] hover:border-[#A9CCE5] editorial-card flex flex-col justify-between"
                >
                  <div>
                    <h3 className="font-heading text-lg font-bold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] dark:group-hover:text-[#7DAAC9] transition-colors mb-2">
                      {subtopic.title}
                    </h3>
                    <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] leading-[1.65] mb-4">
                      {subtopic.summary}
                    </p>
                  </div>
                  <span className="font-heading text-xs font-bold text-[#527D9D] dark:text-[#7DAAC9] inline-flex items-center gap-1">
                    <span>Explore guide</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Published Dispatches in This Category */}
        <section className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#EAF3FA] dark:bg-[#13222F]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-4 mb-8 border-b border-[#DCE8F1] dark:border-[#24384A] gap-3">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#527D9D] dark:text-[#7DAAC9] font-semibold block mb-1">
                  Published Archive
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#283D50] dark:text-[#EAF2F8]">
                  {categoryMeta.label} Articles ({articles.length})
                </h2>
              </div>
              <Link
                href={`/tech-articles?category=${slug}#articles`}
                className="font-heading text-xs font-bold text-[#527D9D] dark:text-[#7DAAC9] hover:underline inline-flex items-center gap-1"
              >
                <span>Filter interactively in Tech Articles</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          </div>
        </section>

        {/* Curated Medium Stories Matching This Topic Desk */}
        <MediumFeedSection
          initialPosts={mediumCategoryPosts}
          initialError={mediumFeed.error}
          section="tech-ai"
          eyebrow={`Medium · ${categoryMeta.label}`}
          heading={`Curated ${categoryMeta.label} Stories on Medium`}
          subheading={`Recent stories from @learnwithme24 aligned with ${categoryMeta.label}. Full articles open directly on Medium.`}
          band="white"
        />

        {/* Related Categories Navigation */}
        <section className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
            <div className="pb-4 mb-8 border-b border-[#DCE8F1] dark:border-[#24384A]">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#527D9D] dark:text-[#7DAAC9] font-semibold block mb-1">
                Continue Exploring
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#283D50] dark:text-[#EAF2F8]">
                Other Tech Articles Categories &amp; Hubs
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {seoMeta.relatedCategories.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/category/${rel.slug}`}
                  className="group p-6 rounded-[8px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] hover:border-[#A9CCE5] editorial-card"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#527D9D] dark:text-[#7DAAC9] font-semibold block mb-2">
                    Category Hub
                  </span>
                  <h3 className="font-heading text-xl font-bold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] transition-colors mb-2">
                    {rel.label} &rarr;
                  </h3>
                  <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] leading-[1.65]">
                    {rel.summary}
                  </p>
                </Link>
              ))}

              <Link
                href="/ai-hub"
                className="group p-6 rounded-[8px] bg-[#E5F1FA] dark:bg-[#172837] border border-[#DCE8F1] dark:border-[#24384A] hover:border-[#A9CCE5] editorial-card"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#527D9D] dark:text-[#7DAAC9] font-semibold block mb-2">
                  Platform Section
                </span>
                <h3 className="font-heading text-xl font-bold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] transition-colors mb-2">
                  AI Hub &amp; Study Library &rarr;
                </h3>
                <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] leading-[1.65]">
                  Browse honest AI tool reviews, plain-English primers, and open computer science references.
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
