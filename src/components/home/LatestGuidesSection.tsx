import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Clock } from "lucide-react";
import { editorialArticles, getTechSubcategory } from "@/data/editorialArticles";

const FEATURED_SLUGS = [
  "how-to-use-ai-to-learn-python",
  "what-is-cloud-computing",
  "canva-magic-studio-review",
  "understanding-cac-ltv-burn-rate-runway",
] as const;

function getCategoryBadgeClasses(slug: string): string {
  switch (slug) {
    case "ai-tech":
      return "bg-[#E8F2FF] dark:bg-blue-950/60 text-[#2563B0] dark:text-blue-300";
    case "design-growth":
      return "bg-[#FFF0E5] dark:bg-orange-950/50 text-[#A8561C] dark:text-orange-300";
    case "startups-biz":
      return "bg-[#F2EAFE] dark:bg-purple-950/50 text-[#7443A8] dark:text-purple-300";
    default:
      return "bg-[#E5F7EF] dark:bg-emerald-950/50 text-[#1F7550] dark:text-emerald-300";
  }
}

export default function LatestGuidesSection() {
  const picked = FEATURED_SLUGS.map((slug) =>
    editorialArticles.find((a) => a.slug === slug)
  ).filter((a): a is NonNullable<typeof a> => Boolean(a));

  const leadArticle = picked[0] || editorialArticles[0];
  const secondaryArticles = picked.slice(1, 4);
  const leadCategory = getTechSubcategory(leadArticle);

  return (
    <section className="w-full bg-[#F8FAFC] dark:bg-slate-950/70 border-b border-slate-200/80 dark:border-slate-800 py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="max-w-xl">
            <span className="inline-block px-3 py-1 rounded-full bg-[#FFF0E5] dark:bg-orange-950/50 text-[#A8561C] dark:text-orange-300 text-xs font-heading font-semibold mb-3">
              Editorial Guides
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172033] dark:text-white leading-tight">
              Curiosity starts here.
            </h2>
            <p className="mt-2.5 text-base sm:text-lg text-[#64748B] dark:text-slate-400">
              Explore ideas, understand technology and discover something new.
            </p>
          </div>

          <Link
            href="/tech-articles"
            className="inline-flex items-center gap-1.5 font-heading text-sm font-bold text-[#2563B0] dark:text-blue-400 hover:underline shrink-0"
          >
            <span>Explore All Articles &rarr;</span>
          </Link>
        </div>

        {/* Editorial Magazine Spread: Lead Article + 3 Varied Supporting Guides */}
        <div className="space-y-6">
          {/* Lead Editorial Feature */}
          <Link
            href={`/articles/${leadArticle.slug}`}
            className="group rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden grid grid-cols-1 lg:grid-cols-12 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3478D4]/40 hover:shadow-lg hover:shadow-slate-200/60 dark:hover:shadow-none"
          >
            {leadArticle.coverImage && (
              <div className="relative lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:min-h-[320px] bg-[#E8F2FF] dark:bg-slate-800 overflow-hidden border-b lg:border-b-0 lg:border-r border-slate-200/80 dark:border-slate-800">
                <Image
                  src={leadArticle.coverImage}
                  alt={leadArticle.coverAlt || leadArticle.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
            )}

            <div className={`${leadArticle.coverImage ? "lg:col-span-6" : "lg:col-span-12"} p-7 sm:p-9 flex flex-col justify-between`}>
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-heading font-semibold ${getCategoryBadgeClasses(
                      leadArticle.categorySlug
                    )}`}
                  >
                    {leadCategory.label}
                  </span>
                  {leadArticle.readTime && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B] dark:text-slate-400">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{leadArticle.readTime}</span>
                    </span>
                  )}
                </div>

                <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#172033] dark:text-white group-hover:text-[#2563B0] dark:group-hover:text-blue-400 leading-snug mb-3 transition-colors">
                  {leadArticle.title}
                </h3>

                <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-400 leading-[1.72] line-clamp-3 mb-6">
                  {leadArticle.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-heading font-bold text-[#2563B0] dark:text-blue-400">
                <span>Read Featured Guide</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </div>
            </div>
          </Link>

          {/* 3 Magazine-Style Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {secondaryArticles.map((article, idx) => {
              const cat = getTechSubcategory(article);
              return (
                <Link
                  key={article.slug}
                  href={`/articles/${article.slug}`}
                  className="group rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3478D4]/40 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-heading font-semibold ${getCategoryBadgeClasses(
                          article.categorySlug
                        )}`}
                      >
                        {cat.label}
                      </span>
                      <span className="font-mono text-[11px] font-bold text-slate-400">
                        0{idx + 2}
                      </span>
                    </div>

                    <h3 className="font-heading text-lg sm:text-xl font-bold text-[#172033] dark:text-white group-hover:text-[#2563B0] dark:group-hover:text-blue-400 leading-snug mb-2.5 transition-colors">
                      {article.title}
                    </h3>

                    <p className="text-sm text-[#64748B] dark:text-slate-400 leading-[1.68] line-clamp-3 mb-5">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                    {article.readTime ? (
                      <span className="inline-flex items-center gap-1 font-medium text-[#64748B] dark:text-slate-400">
                        <Clock className="w-3 h-3" aria-hidden="true" />
                        <span>{article.readTime}</span>
                      </span>
                    ) : (
                      <span />
                    )}
                    <span className="inline-flex items-center gap-1 font-heading font-bold text-[#2563B0] dark:text-blue-400">
                      <span>Read</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
