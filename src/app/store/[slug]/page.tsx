import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/store/ProductCard";
import ProductMockup from "@/components/store/ProductMockup";
import NewsletterSignup from "@/components/editorial/NewsletterSignup";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import {
  digitalProducts,
  getProductBySlug
} from "@/data/products";
import { siteConfig } from "@/lib/siteConfig";

export async function generateStaticParams() {
  return digitalProducts.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  const url = `${siteConfig.url}/store/${product.slug}`;
  const ogImageUrl = `${siteConfig.url}/opengraph-image`;

  return {
    title: `${product.title} — Digital Products`,
    description: product.subtitle || product.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${product.title} | ${siteConfig.name} Store`,
      description: product.subtitle || product.description,
      url,
      type: "website",
      siteName: siteConfig.name,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: product.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.title} | ${siteConfig.name} Store`,
      description: product.subtitle || product.description,
      creator: siteConfig.twitterHandle,
      images: [ogImageUrl],
    },
  };
}

export default async function ProductDetailPage({
  params
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "Store", url: "/store" },
      { name: product.title, url: `/store/${product.slug}` },
    ],
    siteConfig.url
  );

  const relatedProducts = digitalProducts
    .filter((p) => p.slug !== product.slug)
    .slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] dark:bg-[#0B0D13] text-[#12141A] dark:text-[#F3F4F6] transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />

      <main className="flex-1">

        {/* Editorial Product Masthead Header */}
        <header className="pt-12 sm:pt-16 pb-10 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0E111A] transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            {/* Breadcrumb Navigation */}
            <nav className="flex items-center gap-2 text-2xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400 mb-6" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-neutral-900 dark:hover:text-white transition-colors">Dispatch</Link>
              <span className="text-neutral-300 dark:text-neutral-700">/</span>
              <Link href="/store" className="hover:text-neutral-900 dark:hover:text-white transition-colors">Store</Link>
              <span className="text-neutral-300 dark:text-neutral-700">/</span>
              <span className="text-neutral-900 dark:text-neutral-100 truncate max-w-[240px] font-bold">{product.title}</span>
            </nav>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div className="max-w-3xl">
                <div className="flex items-center gap-2.5 mb-3">
                  <span className="w-1.5 h-1.5 bg-amber-600 dark:bg-amber-400" />
                  <span className="text-2xs font-mono uppercase tracking-widest font-bold text-amber-600 dark:text-amber-400">
                    {product.category}
                  </span>
                  {product.badge && (
                    <>
                      <span className="text-neutral-300 dark:text-neutral-700 font-mono">•</span>
                      <span className="text-2xs font-mono uppercase tracking-widest px-2 py-0.5 border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 font-bold">
                        {product.badge}
                      </span>
                    </>
                  )}
                </div>

                <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-950 dark:text-neutral-50 leading-[1.1] mb-4">
                  {product.title}
                </h1>

                <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed font-normal max-w-2xl">
                  {product.subtitle}
                </p>
              </div>

              {/* Header Quick Meta Pills */}
              <div className="flex flex-wrap lg:flex-col lg:items-end gap-2 text-xs font-mono text-neutral-500 shrink-0">
                <div className="px-3 py-1.5 border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/40">
                  <span className="text-neutral-400 mr-2">Version</span>
                  <strong className="text-neutral-900 dark:text-white">{product.version}</strong>
                </div>
                <div className="px-3 py-1.5 border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/40">
                  <span className="text-neutral-400 mr-2">Format</span>
                  <strong className="text-neutral-900 dark:text-white">{product.format.split("&")[0]}</strong>
                </div>
                <div className="px-3 py-1.5 border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/40">
                  <span className="text-neutral-400 mr-2">License</span>
                  <strong className="text-neutral-900 dark:text-white">Commercial Rights</strong>
                </div>
              </div>
            </div>

          </div>
        </header>

        {/* Product Details & Purchase Layout */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">

            {/* Left Column: Product Breakdown (8 cols) */}
            <div className="lg:col-span-8 space-y-12">

              {/* Product Visual Mockup Canvas */}
              <div>
                <ProductMockup product={product} variant="detail" />
              </div>

              {/* Architectural Overview */}
              <section className="pt-4">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-1.5 h-1.5 bg-amber-600 dark:bg-amber-400" />
                  <span className="text-2xs font-mono uppercase tracking-widest font-bold text-neutral-900 dark:text-white">
                    Design &amp; Architectural Intent
                  </span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white tracking-tight mb-4 pb-2 border-b border-neutral-200 dark:border-neutral-800">
                  Overview
                </h2>
                <p className="text-neutral-700 dark:text-neutral-300 text-base sm:text-lg leading-relaxed font-normal">
                  {product.description}
                </p>
              </section>

              {/* Key System Highlights */}
              <section>
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-1.5 h-1.5 bg-amber-600 dark:bg-amber-400" />
                  <span className="text-2xs font-mono uppercase tracking-widest font-bold text-neutral-900 dark:text-white">
                    Core Capabilities
                  </span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white tracking-tight mb-4 pb-2 border-b border-neutral-200 dark:border-neutral-800">
                  System Highlights
                </h2>
                <ul className="space-y-3 bg-white dark:bg-[#11141E] border border-neutral-200/90 dark:border-neutral-800/80 p-6 list-none">
                  {product.highlights.map((highlight, idx) => (
                    <li key={idx} className="text-neutral-800 dark:text-neutral-200 text-sm sm:text-base leading-relaxed flex items-start gap-3">
                      <span className="text-amber-600 dark:text-amber-400 font-mono text-sm mt-0.5">✓</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* What Is Included */}
              <section>
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-1.5 h-1.5 bg-amber-600 dark:bg-amber-400" />
                  <span className="text-2xs font-mono uppercase tracking-widest font-bold text-neutral-900 dark:text-white">
                    Deliverable Modules
                  </span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white tracking-tight mb-6 pb-2 border-b border-neutral-200 dark:border-neutral-800">
                  What&apos;s Included in This Package
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {product.whatIsIncluded.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-5 bg-white dark:bg-[#11141E] border border-neutral-200/90 dark:border-neutral-800/80 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors"
                    >
                      <span className="font-mono text-xs font-bold text-amber-600 dark:text-amber-400 block mb-2">
                        {String(idx + 1).padStart(2, "0")} / MODULE
                      </span>
                      <h3 className="font-serif text-base sm:text-lg font-bold text-neutral-950 dark:text-white mb-2">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Technical Specifications */}
              <section>
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-1.5 h-1.5 bg-amber-600 dark:bg-amber-400" />
                  <span className="text-2xs font-mono uppercase tracking-widest font-bold text-neutral-900 dark:text-white">
                    Environment &amp; Compatibility
                  </span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white tracking-tight mb-6 pb-2 border-b border-neutral-200 dark:border-neutral-800">
                  Technical Specifications
                </h2>
                <div className="overflow-x-auto border border-neutral-200/90 dark:border-neutral-800/80">
                  <table className="min-w-full divide-y divide-neutral-200 dark:divide-neutral-800 text-left text-sm">
                    <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800 bg-white dark:bg-[#11141E]">
                      <tr>
                        <td className="px-5 py-3.5 font-mono text-xs font-bold text-neutral-500 w-1/3 bg-neutral-50/60 dark:bg-neutral-900/40">
                          FILE FORMAT
                        </td>
                        <td className="px-5 py-3.5 text-neutral-900 dark:text-white text-sm">
                          {product.specifications.format}
                        </td>
                      </tr>
                      <tr>
                        <td className="px-5 py-3.5 font-mono text-xs font-bold text-neutral-500 bg-neutral-50/60 dark:bg-neutral-900/40">
                          COMPATIBILITY
                        </td>
                        <td className="px-5 py-3.5 text-neutral-900 dark:text-white text-sm">
                          {product.specifications.compatibility}
                        </td>
                      </tr>
                      <tr>
                        <td className="px-5 py-3.5 font-mono text-xs font-bold text-neutral-500 bg-neutral-50/60 dark:bg-neutral-900/40">
                          DELIVERY METHOD
                        </td>
                        <td className="px-5 py-3.5 text-neutral-900 dark:text-white text-sm">
                          {product.specifications.delivery}
                        </td>
                      </tr>
                      <tr>
                        <td className="px-5 py-3.5 font-mono text-xs font-bold text-neutral-500 bg-neutral-50/60 dark:bg-neutral-900/40">
                          USAGE RIGHTS
                        </td>
                        <td className="px-5 py-3.5 text-neutral-900 dark:text-white text-sm">
                          {product.specifications.license}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

            </div>

            {/* Right Column: Sticky Purchase Action Card (4 cols) */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 p-6 sm:p-8 bg-white dark:bg-[#11141E] border border-neutral-200/90 dark:border-neutral-800/80 space-y-6">

                {/* Price Display */}
                <div className="pb-6 border-b border-neutral-200 dark:border-neutral-800">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-1.5 h-1.5 bg-amber-600 dark:bg-amber-400" />
                    <span className="text-2xs font-mono uppercase tracking-widest font-bold text-neutral-500 dark:text-neutral-400">
                      Standard License
                    </span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-serif text-4xl font-bold text-neutral-950 dark:text-white">
                      ${product.price}
                    </span>
                    <span className="text-xs font-mono text-neutral-500 uppercase">
                      {product.currency} • One-time purchase
                    </span>
                  </div>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-2 leading-relaxed">
                    Includes all {product.whatIsIncluded.length} modules, lifetime version updates, and full commercial usage rights.
                  </p>
                </div>

                {/* Primary CTA */}
                <div>
                  <a
                    href={`mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(
                      `[Digital Store Access] ${product.title}`
                    )}&body=${encodeURIComponent(
                      `Hello Design The Thought Desk,\n\nI am requesting direct access or an early download key for: ${product.title} ($${product.price} USD).\n\nPlease provide payment details or direct checkout instructions.\n\nThank you!`
                    )}`}
                    className="w-full flex items-center justify-center gap-2 py-3.5 bg-neutral-950 dark:bg-neutral-50 text-white dark:text-neutral-950 font-mono text-xs uppercase tracking-wider font-bold hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors"
                  >
                    <span>Request Early Access</span>
                    <span>&rarr;</span>
                  </a>
                  <p className="text-2xs font-mono text-neutral-400 text-center mt-2.5">
                    Automated checkout opens with the next release batch.
                  </p>
                </div>

                {/* Guarantee & Rights Checkmarks */}
                <div className="space-y-3 pt-4 border-t border-neutral-200/80 dark:border-neutral-800/80 text-xs text-neutral-600 dark:text-neutral-400">
                  <div className="flex items-start gap-2.5">
                    <span className="text-amber-600 dark:text-amber-400 font-mono text-xs mt-0.5">✓</span>
                    <span><strong>Commercial Rights:</strong> Unlimited personal and client production usage.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="text-amber-600 dark:text-amber-400 font-mono text-xs mt-0.5">✓</span>
                    <span><strong>Direct Support:</strong> Direct technical support from the editorial engineering team.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="text-amber-600 dark:text-amber-400 font-mono text-xs mt-0.5">✓</span>
                    <span><strong>Zero Subscriptions:</strong> Pay once, own and customize forever without monthly lock-in.</span>
                  </div>
                </div>

                {/* Inquiries Link */}
                <div className="pt-4 border-t border-neutral-200/80 dark:border-neutral-800/80 text-center">
                  <Link
                    href="/contact"
                    className="text-xs font-mono text-neutral-500 hover:text-neutral-950 dark:hover:text-white transition-colors"
                  >
                    Questions about this toolkit? Contact our desk &rarr;
                  </Link>
                </div>

              </div>
            </aside>

          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <section className="py-16 sm:py-20 bg-white dark:bg-[#0E111A] border-t border-neutral-200 dark:border-neutral-800 transition-colors">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between pb-4 mb-8 border-b border-neutral-200 dark:border-neutral-800">
                <div className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 bg-amber-600 dark:bg-amber-400" />
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white tracking-tight">
                    Related Digital Resources
                  </h2>
                </div>
                <Link
                  href="/store"
                  className="text-2xs font-mono uppercase tracking-widest font-bold text-neutral-900 dark:text-white hover:text-amber-600 dark:hover:text-amber-400 transition-colors flex items-center gap-1.5"
                >
                  <span>View All Products</span>
                  <span>&rarr;</span>
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {relatedProducts.map((rel) => (
                  <ProductCard key={rel.slug} product={rel} variant="standard" />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Newsletter Section */}
        <section className="py-16 sm:py-20 border-t border-neutral-200 dark:border-neutral-800 bg-[#FAFAFA] dark:bg-[#0B0D13] transition-colors">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <NewsletterSignup />
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
