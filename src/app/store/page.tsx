import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/store/ProductCard";
import NewsletterSignup from "@/components/editorial/NewsletterSignup";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import { 
  digitalProducts, 
  productCategories, 
  getFeaturedProducts,
  getProductsByCategory
} from "@/data/products";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Digital Store — Publication-Grade Toolkits & Operating Systems",
  description: "A curated collection of practitioner-engineered workspaces, sponsorship pitch decks, visual Pinterest kits, and LLM prompt architectures.",
  alternates: {
    canonical: `${siteConfig.url}/store`,
  },
  openGraph: {
    title: `Digital Store | ${siteConfig.name}`,
    description: "A curated collection of practitioner-engineered workspaces, sponsorship pitch decks, visual Pinterest kits, and LLM prompt architectures.",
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
    title: `Digital Store | ${siteConfig.name}`,
    description: "A curated collection of practitioner-engineered workspaces, sponsorship pitch decks, visual Pinterest kits, and LLM prompt architectures.",
    creator: siteConfig.twitterHandle,
    images: [`${siteConfig.url}/opengraph-image`],
  },
};

export default function StorePage() {
  const featuredProducts = getFeaturedProducts();
  const leadProduct = featuredProducts[0] || digitalProducts[0];
  const sideProducts = digitalProducts.filter((p) => p.slug !== leadProduct.slug).slice(0, 3);

  const creatorTemplates = getProductsByCategory("creator-templates");
  const digitalPlanners = getProductsByCategory("digital-planners");
  const pinterestKits = getProductsByCategory("pinterest-kits");
  const aiPromptBundles = getProductsByCategory("ai-prompt-bundles");

  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "Store", url: "/store" },
    ],
    siteConfig.url
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] dark:bg-[#0B0D13] text-[#12141A] dark:text-[#F3F4F6] transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />

      <main className="flex-1">

        {/* Section 1: Editorial Masthead Hero Intro */}
        <section className="pt-12 sm:pt-16 pb-12 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0E111A] transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-neutral-200/80 dark:border-neutral-800/80">
              <div className="max-w-3xl">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-1.5 h-1.5 bg-amber-600 dark:bg-amber-400" />
                  <span className="text-2xs font-mono uppercase tracking-widest font-bold text-neutral-500 dark:text-neutral-400">
                    Vol. 2026 • Curated Digital Systems &amp; Toolkits
                  </span>
                </div>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-950 dark:text-white leading-[1.1] mb-5">
                  Digital Products for Founders &amp; Creators
                </h1>
                <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed font-normal max-w-2xl">
                  Practitioner-engineered workspaces, sponsorship pitch decks, visual pin systems, and frontier AI prompt architectures. Minimalist tools built to accelerate execution without subscription fatigue.
                </p>
              </div>

              {/* Fast Category Access Pills (matching homepage header pills) */}
              <div className="flex flex-wrap items-center gap-2 lg:justify-end shrink-0">
                {productCategories.map((cat) => (
                  <a
                    key={cat.slug}
                    href={`#${cat.slug}`}
                    className="px-3.5 py-2 border border-neutral-300 dark:border-neutral-700 hover:border-neutral-900 dark:hover:border-neutral-100 bg-neutral-50 dark:bg-neutral-900 text-xs font-mono uppercase tracking-wider font-semibold text-neutral-800 dark:text-neutral-200 transition-colors"
                  >
                    {cat.name} &darr;
                  </a>
                ))}
              </div>
            </div>

            {/* Section 2: Top Magazine Spread (Lead Flagship + Curated Releases) */}
            <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">

              {/* Left Column: Lead Flagship Release (8 Cols) */}
              <div className="lg:col-span-8">
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-1.5 h-1.5 bg-amber-600 dark:bg-amber-400" />
                  <span className="text-2xs font-mono uppercase tracking-widest font-bold text-neutral-900 dark:text-white">
                    Flagship Release of the Month
                  </span>
                </div>
                {leadProduct && (
                  <ProductCard product={leadProduct} variant="featured" />
                )}
              </div>

              {/* Right Column: Curated Releases Briefing (4 Cols) */}
              <aside className="lg:col-span-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 mb-6 border-b border-neutral-200 dark:border-neutral-800">
                    <span className="text-2xs font-mono uppercase tracking-widest font-bold text-neutral-900 dark:text-white">
                      Curated Toolkit Releases
                    </span>
                    <span className="text-[11px] font-mono text-neutral-400">
                      Production Ready
                    </span>
                  </div>

                  <div className="space-y-4">
                    {sideProducts.map((product, idx) => (
                      <ProductCard
                        key={product.slug}
                        product={product}
                        variant="horizontal"
                        index={idx}
                      />
                    ))}
                  </div>
                </div>

                {/* Instant Delivery Assurance Card */}
                <div className="mt-8 pt-6 border-t border-neutral-200 dark:border-neutral-800">
                  <div className="p-4 border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#11141E]">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="w-1.5 h-1.5 bg-amber-600 dark:bg-amber-400" />
                      <span className="text-2xs font-mono uppercase tracking-widest text-neutral-900 dark:text-white font-bold">
                        Editorial Standard
                      </span>
                    </div>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      Every asset is tested in production workflows. Instant digital access, lifetime minor updates, and single-user commercial license included.
                    </p>
                  </div>
                </div>
              </aside>

            </div>
          </div>
        </section>

        {/* Section 3: Creator Templates & Pitch Decks */}
        <section id="creator-templates" className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-4 mb-8 border-b border-neutral-200 dark:border-neutral-800">
            <div>
              <span className="text-2xs font-mono uppercase tracking-widest font-bold text-amber-600 dark:text-amber-400 block mb-1">
                Category 01 • Partnership &amp; Brand Systems
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-950 dark:text-white tracking-tight">
                Creator Templates &amp; Media Kits
              </h2>
              <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1 max-w-xl font-normal">
                Publication-grade pitch decks, rate card frameworks, and audience demographic spreads for independent digital publications.
              </p>
            </div>
            <span className="text-xs font-mono text-neutral-400 mt-2 sm:mt-0">
              {creatorTemplates.length} Resource Available
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {creatorTemplates.map((product) => (
              <ProductCard key={product.slug} product={product} variant="standard" />
            ))}
          </div>
        </section>

        {/* Section 4: Digital Planners & Founder Systems */}
        <section id="digital-planners" className="py-16 sm:py-20 bg-white dark:bg-[#0E111A] border-t border-neutral-200 dark:border-neutral-800 transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-4 mb-8 border-b border-neutral-200 dark:border-neutral-800">
              <div>
                <span className="text-2xs font-mono uppercase tracking-widest font-bold text-amber-600 dark:text-amber-400 block mb-1">
                  Category 02 • Venture Architecture &amp; Execution
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-950 dark:text-white tracking-tight">
                  Digital Planners &amp; Founder OS
                </h2>
                <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1 max-w-xl font-normal">
                  Minimalist Notion workspaces, unit economics models, runway calculators, and agile sprint hubs for solo builders.
                </p>
              </div>
              <span className="text-xs font-mono text-neutral-400 mt-2 sm:mt-0">
                {digitalPlanners.length} Resource Available
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {digitalPlanners.map((product) => (
                <ProductCard key={product.slug} product={product} variant="standard" />
              ))}
            </div>
          </div>
        </section>

        {/* Section 5: Pinterest Editorial Growth Kits */}
        <section id="pinterest-kits" className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-4 mb-8 border-b border-neutral-200 dark:border-neutral-800">
            <div>
              <span className="text-2xs font-mono uppercase tracking-widest font-bold text-amber-600 dark:text-amber-400 block mb-1">
                Category 03 • Organic Discovery &amp; Click Architecture
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-950 dark:text-white tracking-tight">
                Pinterest Kits &amp; Visual Templates
              </h2>
              <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1 max-w-xl font-normal">
                Strict 2:3 vertical aspect ratio pin layouts engineered with high-contrast typography to halt the mobile scroll.
              </p>
            </div>
            <span className="text-xs font-mono text-neutral-400 mt-2 sm:mt-0">
              {pinterestKits.length} Resource Available
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {pinterestKits.map((product) => (
              <ProductCard key={product.slug} product={product} variant="standard" />
            ))}
          </div>
        </section>

        {/* Section 6: AI Prompt Bundles & Scaffolds */}
        <section id="ai-prompt-bundles" className="py-16 sm:py-20 bg-white dark:bg-[#0E111A] border-t border-neutral-200 dark:border-neutral-800 transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-4 mb-8 border-b border-neutral-200 dark:border-neutral-800">
              <div>
                <span className="text-2xs font-mono uppercase tracking-widest font-bold text-amber-600 dark:text-amber-400 block mb-1">
                  Category 04 • Frontier Engineering &amp; Agent Scaffolds
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-950 dark:text-white tracking-tight">
                  Frontier AI Prompt Architectures
                </h2>
                <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1 max-w-xl font-normal">
                  Production prompt chains, structured XML schemas, and tool-use system directives for Claude, GPT-4o, and Gemini.
                </p>
              </div>
              <span className="text-xs font-mono text-neutral-400 mt-2 sm:mt-0">
                {aiPromptBundles.length} Resource Available
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {aiPromptBundles.map((product) => (
                <ProductCard key={product.slug} product={product} variant="standard" />
              ))}
            </div>
          </div>
        </section>

        {/* Section 7: The Design The Thought Editorial Commitment */}
        <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="pb-4 mb-8 border-b border-neutral-200 dark:border-neutral-800">
            <span className="text-2xs font-mono uppercase tracking-widest font-bold text-amber-600 dark:text-amber-400 block mb-1">
              Quality Commitment
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-950 dark:text-white tracking-tight">
              Why Choose Our Digital Resources
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="border border-neutral-200/90 dark:border-neutral-800/80 bg-white dark:bg-[#11141E] p-6 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors">
              <span className="font-mono text-xs font-bold text-amber-600 dark:text-amber-400 block mb-2">
                01 / INTENTIONAL
              </span>
              <h3 className="font-serif text-lg font-bold text-neutral-950 dark:text-white mb-2">
                Built by Practitioners
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Created and stress-tested in actual editorial operations, startup roadmaps, and content production pipelines.
              </p>
            </div>

            <div className="border border-neutral-200/90 dark:border-neutral-800/80 bg-white dark:bg-[#11141E] p-6 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors">
              <span className="font-mono text-xs font-bold text-amber-600 dark:text-amber-400 block mb-2">
                02 / ZERO LOCK-IN
              </span>
              <h3 className="font-serif text-lg font-bold text-neutral-950 dark:text-white mb-2">
                One-Time Ownership
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                No monthly recurring subscription fees. Download your files and keep them permanently in your local drive or workspace.
              </p>
            </div>

            <div className="border border-neutral-200/90 dark:border-neutral-800/80 bg-white dark:bg-[#11141E] p-6 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors">
              <span className="font-mono text-xs font-bold text-amber-600 dark:text-amber-400 block mb-2">
                03 / COMMERCIAL RIGHTS
              </span>
              <h3 className="font-serif text-lg font-bold text-neutral-950 dark:text-white mb-2">
                Client &amp; Brand Usage
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Full commercial rights included for client pitches, sponsored newsletters, and marketing campaigns without additional license fees.
              </p>
            </div>

            <div className="border border-neutral-200/90 dark:border-neutral-800/80 bg-white dark:bg-[#11141E] p-6 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors">
              <span className="font-mono text-xs font-bold text-amber-600 dark:text-amber-400 block mb-2">
                04 / SYSTEM UPDATES
              </span>
              <h3 className="font-serif text-lg font-bold text-neutral-950 dark:text-white mb-2">
                Lifetime Minor Revisions
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Whenever platforms like Figma, Canva, Notion, or LLM APIs release structural updates, our source templates are refreshed.
              </p>
            </div>
          </div>
        </section>

        {/* Section 8: Newsletter Section */}
        <section className="py-16 sm:py-20 border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0E111A] transition-colors">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <NewsletterSignup />
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
