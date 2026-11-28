import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/store/ProductCard";
import NewsletterSignup from "@/components/editorial/NewsletterSignup";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { 
  digitalProducts, 
  productCategories, 
  getFeaturedProducts 
} from "@/data/products";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Digital Products Store — Templates, Operating Systems & Toolkits",
  description: "Publication-grade digital resources for founders, creators, and engineers: Creator Media Kits, Notion Founder OS, Pinterest Growth Kits, and LLM Prompt Packs.",
  alternates: {
    canonical: `${siteConfig.url}/store`,
  },
  openGraph: {
    title: `Digital Products Store | ${siteConfig.name}`,
    description: "Publication-grade digital resources for founders, creators, and engineers: Creator Media Kits, Notion Founder OS, Pinterest Growth Kits, and LLM Prompt Packs.",
    url: `${siteConfig.url}/store`,
    siteName: siteConfig.name,
    type: "website",
    images: [
      {
        url: `${siteConfig.url}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: `Design The Thought Digital Store`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Digital Products Store | ${siteConfig.name}`,
    description: "Publication-grade digital resources for founders, creators, and engineers: Creator Media Kits, Notion Founder OS, Pinterest Growth Kits, and LLM Prompt Packs.",
    creator: siteConfig.twitterHandle,
    images: [`${siteConfig.url}/opengraph-image`],
  },
};

export default function StorePage() {
  const featuredProducts = getFeaturedProducts();

  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "Store", url: "/store" },
    ],
    siteConfig.url
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] dark:bg-[#0B0D13] text-neutral-900 dark:text-neutral-100 transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />

      <main className="flex-1">
        
        {/* Storefront Hero Section */}
        <section className="pt-12 sm:pt-16 pb-12 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0E111A] transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-neutral-500 dark:text-neutral-400 mb-6" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-neutral-900 dark:hover:text-white transition-colors">Dispatch</Link>
              <span className="text-neutral-300 dark:text-neutral-700">/</span>
              <span className="text-neutral-900 dark:text-neutral-100">Digital Store</span>
            </nav>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-neutral-200/80 dark:border-neutral-800/80">
              <div className="max-w-3xl">
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] font-bold text-neutral-500 dark:text-neutral-400 block mb-3">
                  Production Assets • Digital Toolkits • Systems
                </span>
                <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-neutral-950 dark:text-white leading-[1.12] mb-5">
                  Digital Products for Creators &amp; Founders
                </h1>
                <p className="font-serif italic text-lg sm:text-xl text-neutral-600 dark:text-neutral-300 leading-relaxed font-normal max-w-2xl">
                  Practitioner-engineered workspaces, media kits, visual pin systems, and AI prompts. Minimalist tools built to accelerate execution without subscription fatigue.
                </p>
              </div>

              {/* Category Anchor Pills */}
              <div className="flex flex-wrap gap-2 lg:justify-end shrink-0">
                {productCategories.map((cat) => (
                  <a
                    key={cat.slug}
                    href={`#${cat.slug}`}
                    className="px-3 py-1.5 border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-900 text-xs font-mono uppercase tracking-wider text-neutral-700 dark:text-neutral-300 hover:border-neutral-900 dark:hover:border-neutral-100 transition-colors"
                  >
                    {cat.name}
                  </a>
                ))}
              </div>
            </div>

            {/* Catalogue Highlights Summary */}
            <div className="pt-8 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono">
              <div className="p-3 border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30">
                <span className="text-neutral-400 block mb-0.5">Delivery</span>
                <span className="font-semibold text-neutral-900 dark:text-white">Instant Digital Access</span>
              </div>
              <div className="p-3 border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30">
                <span className="text-neutral-400 block mb-0.5">License</span>
                <span className="font-semibold text-neutral-900 dark:text-white">Commercial Rights Included</span>
              </div>
              <div className="p-3 border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30">
                <span className="text-neutral-400 block mb-0.5">Design</span>
                <span className="font-semibold text-neutral-900 dark:text-white">Editorial &amp; Minimalist</span>
              </div>
              <div className="p-3 border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30">
                <span className="text-neutral-400 block mb-0.5">Updates</span>
                <span className="font-semibold text-neutral-900 dark:text-white">Free Version Revisions</span>
              </div>
            </div>

          </div>
        </section>

        {/* Featured Products Spread */}
        {featuredProducts.length > 0 && (
          <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between pb-4 mb-8 border-b border-neutral-200 dark:border-neutral-800">
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 bg-neutral-950 dark:bg-white" />
                <h2 className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-neutral-950 dark:text-white">
                  Featured Digital Releases
                </h2>
              </div>
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-400">
                Flagship Systems
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {featuredProducts.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          </section>
        )}

        {/* Complete Product Catalogue by Category */}
        <section className="py-14 bg-white dark:bg-[#0E111A] border-t border-neutral-200 dark:border-neutral-800 transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            
            <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-4 border-b border-neutral-200 dark:border-neutral-800">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] font-bold text-neutral-500 dark:text-neutral-400 block mb-1">
                  Full Catalogue
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-neutral-950 dark:text-white">
                  Explore by Resource Category
                </h2>
              </div>
              <span className="text-xs font-mono text-neutral-500 mt-2 sm:mt-0">
                {digitalProducts.length} Toolkits Available
              </span>
            </div>

            {productCategories.map((category) => {
              const categoryProducts = digitalProducts.filter(
                (p) => p.categorySlug === category.slug
              );
              if (categoryProducts.length === 0) return null;

              return (
                <div key={category.slug} id={category.slug} className="scroll-mt-24 space-y-6">
                  <div className="pb-3 border-b border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                    <div>
                      <h3 className="font-serif text-xl sm:text-2xl font-normal text-neutral-950 dark:text-white">
                        {category.name}
                      </h3>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400 font-sans mt-0.5">
                        {category.description}
                      </p>
                    </div>
                    <span className="text-[11px] font-mono text-neutral-400">
                      {categoryProducts.length} {categoryProducts.length === 1 ? "Product" : "Products"}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {categoryProducts.map((product) => (
                      <ProductCard key={product.slug} product={product} />
                    ))}
                  </div>
                </div>
              );
            })}

          </div>
        </section>

        {/* Why Choose Our Resources */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="pb-4 mb-10 border-b border-neutral-200 dark:border-neutral-800">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] font-bold text-neutral-500 dark:text-neutral-400 block mb-1">
              Editorial Standards
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-neutral-950 dark:text-white">
              Why Choose Design The Thought Resources
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 bg-white dark:bg-[#0E111A] border border-neutral-200 dark:border-neutral-800">
              <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block mb-2">Pillar 01</span>
              <h3 className="font-serif text-base font-semibold text-neutral-900 dark:text-white mb-2">
                Built by Practitioners
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed font-sans">
                Every template and framework originates from actual production workflows. We do not synthesize generic, low-effort template packs.
              </p>
            </div>

            <div className="p-6 bg-white dark:bg-[#0E111A] border border-neutral-200 dark:border-neutral-800">
              <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block mb-2">Pillar 02</span>
              <h3 className="font-serif text-base font-semibold text-neutral-900 dark:text-white mb-2">
                Minimalist &amp; Restrained
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed font-sans">
                Strict editorial typography, clean margins, and quiet color systems. Designed to make your work look authoritative and focused.
              </p>
            </div>

            <div className="p-6 bg-white dark:bg-[#0E111A] border border-neutral-200 dark:border-neutral-800">
              <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block mb-2">Pillar 03</span>
              <h3 className="font-serif text-base font-semibold text-neutral-900 dark:text-white mb-2">
                Instant Digital Delivery
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed font-sans">
                Access files immediately upon release with clear setup guides, component specifications, and direct web links.
              </p>
            </div>

            <div className="p-6 bg-white dark:bg-[#0E111A] border border-neutral-200 dark:border-neutral-800">
              <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block mb-2">Pillar 04</span>
              <h3 className="font-serif text-base font-semibold text-neutral-900 dark:text-white mb-2">
                Commercial License
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed font-sans">
                Use templates across unlimited personal and client projects without recurring SaaS subscriptions or hidden usage royalties.
              </p>
            </div>
          </div>
        </section>

        {/* Newsletter Signup for Store Releases */}
        <NewsletterSignup />

      </main>

      <Footer />
    </div>
  );
}
