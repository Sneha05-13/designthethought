import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronRight, ShieldCheck } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import ToolIcon from "@/components/developer-tools/ToolIcon";
import {
  developerToolCategories,
  getDeveloperCategoryById,
  getToolHref,
  getToolsByCategoryId,
} from "@/data/developerTools";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";

const CATEGORY_SLUGS = ["frontend-css", "database-sql", "git-devops", "generators"] as const;

export const dynamicParams = false;

export async function generateStaticParams() {
  return CATEGORY_SLUGS.map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  if (!CATEGORY_SLUGS.includes(category as (typeof CATEGORY_SLUGS)[number])) {
    return {};
  }
  const cat = getDeveloperCategoryById(category);
  if (!cat) return {};

  return buildPageMetadata({
    title: cat.seoTitle,
    description: cat.metaDescription,
    path: cat.href,
    type: "website",
  });
}

export default async function DeveloperToolCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  if (!CATEGORY_SLUGS.includes(category as (typeof CATEGORY_SLUGS)[number])) {
    notFound();
  }

  const cat = getDeveloperCategoryById(category);
  if (!cat) {
    notFound();
  }

  const tools = getToolsByCategoryId(cat.id);
  const siblingCategories = developerToolCategories.filter((c) => c.id !== cat.id);

  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "Developer Toolkit", url: "/developer-tools" },
      { name: cat.name, url: cat.href },
    ],
    siteConfig.url
  );

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${cat.name} Tools`,
    description: cat.metaDescription,
    url: siteConfig.getCanonicalUrl(cat.href),
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: tools.map((t, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: t.name,
        url: siteConfig.getCanonicalUrl(getToolHref(t)),
      })),
    },
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#F4F9FD] dark:bg-[#0F1821] text-[#283D50] dark:text-[#EAF2F8] transition-colors">
      <JsonLd data={[breadcrumbsSchema, collectionSchema]} />
      <Navbar />

      <main className="flex-1 w-full">
        {/* Category Hero */}
        <section className="w-full bg-[#F4F9FD] dark:bg-[#0F1821] py-10 sm:py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 font-heading text-xs uppercase tracking-[0.08em] text-[#687A89] dark:text-[#9BB0C2] font-semibold mb-5"
            >
              <Link href="/" className="hover:text-[#527D9D] transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#A9CCE5]" aria-hidden="true" />
              <Link
                href="/developer-tools"
                className="hover:text-[#527D9D] transition-colors"
              >
                Developer Toolkit
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#A9CCE5]" aria-hidden="true" />
              <span className="text-[#283D50] dark:text-[#EAF2F8] font-bold">
                {cat.name}
              </span>
            </nav>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
              <div className="max-w-3xl">
                <div className="flex flex-wrap items-center gap-2.5 mb-3">
                  <span className="px-2.5 py-0.5 rounded-[4px] font-mono text-[11px] uppercase tracking-[0.08em] font-semibold border border-[#DCE8F1] dark:border-[#24384A] bg-[#E5F1FA] dark:bg-[#172837] text-[#527D9D] dark:text-[#7DAAC9]">
                    {cat.badge}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[4px] font-mono text-[11px] font-medium border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-[#687A89] dark:text-[#9BB0C2]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#527D9D]" aria-hidden="true" />
                    <span>100% client-side execution</span>
                  </span>
                </div>

                <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#283D50] dark:text-[#EAF2F8] leading-[1.15] mb-3">
                  {cat.name} Tools
                </h1>
                <p className="text-base sm:text-lg text-[#687A89] dark:text-[#9BB0C2] leading-relaxed">
                  {cat.intro}
                </p>
              </div>

              <Link
                href="/developer-tools"
                className="self-start lg:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-xs font-heading font-semibold hover:border-[#A9CCE5] hover:text-[#527D9D] transition-colors shrink-0"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>All Categories</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Category Tools Grid */}
        <section className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] py-12 sm:py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-6">
              Included Tools ({tools.length})
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {tools.map((tool) => (
                <Link
                  key={tool.slug}
                  href={getToolHref(tool)}
                  className="group p-6 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] editorial-card flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-[#527D9D] dark:text-[#7DAAC9] flex items-center justify-center mb-4">
                      <ToolIcon name={tool.iconName} className="w-5 h-5" />
                    </div>

                    <h3 className="font-heading text-lg font-bold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] dark:group-hover:text-[#7DAAC9] transition-colors mb-2">
                      {tool.name}
                    </h3>
                    <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] leading-relaxed">
                      {tool.shortDescription}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#DCE8F1] dark:border-[#24384A] flex items-center justify-between text-xs font-heading font-semibold text-[#527D9D] dark:text-[#7DAAC9]">
                    <span>Open {tool.name}</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Category Overview & FAQs */}
        {(cat.workflowSummary || (cat.faqs && cat.faqs.length > 0)) && (
          <section className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#EAF3FA]/60 dark:bg-[#13222F]/70 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
              {cat.workflowSummary && (
                <div className="lg:col-span-6 p-6 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C]">
                  <h2 className="font-heading text-xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-3">
                    About These {cat.name} Tools
                  </h2>
                  <p className="text-sm sm:text-base text-[#283D50]/90 dark:text-[#EAF2F8]/90 leading-relaxed mb-4">
                    {cat.workflowSummary}
                  </p>
                  <div className="flex flex-wrap gap-3 text-xs font-heading font-semibold">
                    <Link
                      href="/developer-tools"
                      className="text-[#527D9D] dark:text-[#7DAAC9] hover:underline"
                    >
                      Explore Full Developer Toolkit
                    </Link>
                    <Link
                      href={cat.id === "frontend-css" ? "/category/design-growth" : "/ai-hub"}
                      className="text-[#527D9D] dark:text-[#7DAAC9] hover:underline"
                    >
                      {cat.id === "frontend-css" ? "Read Design & UI Guides" : "Read Technology Guides"}
                    </Link>
                  </div>
                </div>
              )}

              {cat.faqs && cat.faqs.length > 0 && (
                <div className="lg:col-span-6 p-6 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C]">
                  <h2 className="font-heading text-xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-4">
                    {cat.name} FAQs
                  </h2>
                  <div className="space-y-4">
                    {cat.faqs.map((faq, idx) => (
                      <div key={idx} className="pb-3 border-b border-[#DCE8F1] dark:border-[#24384A] last:border-0 last:pb-0">
                        <h3 className="font-heading text-sm font-bold text-[#283D50] dark:text-[#EAF2F8] mb-1">
                          {faq.question}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#687A89] dark:text-[#9BB0C2] leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Explore Other Categories */}
        <section className="w-full border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-lg sm:text-xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-5">
              Other Developer Toolkit Categories
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {siblingCategories.map((sib) => (
                <Link
                  key={sib.id}
                  href={sib.href}
                  className="p-4 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] editorial-card"
                >
                  <div className="text-[10px] font-mono uppercase font-bold text-[#527D9D] dark:text-[#7DAAC9] mb-1">
                    {sib.badge}
                  </div>
                  <div className="font-heading text-sm font-bold text-[#283D50] dark:text-[#EAF2F8] mb-1">
                    {sib.name}
                  </div>
                  <p className="text-xs text-[#687A89] dark:text-[#9BB0C2] line-clamp-2">
                    {sib.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
