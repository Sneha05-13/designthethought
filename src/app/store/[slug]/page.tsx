import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/store/ProductCard";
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
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] dark:bg-[#0B0D13] text-neutral-900 dark:text-neutral-100 transition-colors">
      <JsonLd data={breadcrumbsSchema} />
      <Navbar />

      <main className="flex-1">
        
        {/* Product Header */}
        <header className="pt-12 pb-10 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0E111A] transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Breadcrumb Navigation */}
            <nav className="flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-neutral-500 dark:text-neutral-400 mb-6" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-neutral-900 dark:hover:text-white transition-colors">Dispatch</Link>
              <span className="text-neutral-300 dark:text-neutral-700">/</span>
              <Link href="/store" className="hover:text-neutral-900 dark:hover:text-white transition-colors">Store</Link>
              <span className="text-neutral-300 dark:text-neutral-700">/</span>
              <span className="text-neutral-400 dark:text-neutral-500 truncate max-w-[200px]">{product.title}</span>
            </nav>

            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
              <div className="max-w-3xl">
                <div className="flex items-center gap-2.5 mb-3">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] font-semibold px-2.5 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 border border-neutral-200 dark:border-neutral-700">
                    {product.category}
                  </span>
                  {product.badge && (
                    <span className="text-[9px] font-mono uppercase tracking-widest px-2 py-0.5 bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 font-bold">
                      {product.badge}
                    </span>
                  )}
                </div>

                <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-neutral-950 dark:text-neutral-50 leading-[1.16] mb-4">
                  {product.title}
                </h1>

                <p className="font-serif italic text-lg sm:text-xl text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-2xl">
                  {product.subtitle}
                </p>
              </div>

              {/* Header Quick Meta */}
              <div className="lg:text-right shrink-0 flex flex-col gap-1 text-xs font-mono text-neutral-500">
                <span>Version: <strong className="text-neutral-900 dark:text-white">{product.version}</strong></span>
                <span>Updated: <strong className="text-neutral-900 dark:text-white">{product.lastUpdated}</strong></span>
                <span>License: <strong className="text-neutral-900 dark:text-white">Commercial</strong></span>
              </div>
            </div>

          </div>
        </header>

        {/* Product Details & Purchase Layout */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            
            {/* Left Column: Product Breakdown (8 cols) */}
            <div className="lg:col-span-8 space-y-12">
              
              {/* Overview Section */}
              <section>
                <h2 className="font-serif text-2xl font-normal text-neutral-950 dark:text-white tracking-tight mb-4 pb-2 border-b border-neutral-200 dark:border-neutral-800">
                  Product Overview
                </h2>
                <p className="text-neutral-800 dark:text-neutral-200 text-lg leading-relaxed font-sans font-normal mb-6">
                  {product.description}
                </p>
              </section>

              {/* Key Highlights */}
              <section>
                <h2 className="font-serif text-2xl font-normal text-neutral-950 dark:text-white tracking-tight mb-4 pb-2 border-b border-neutral-200 dark:border-neutral-800">
                  Key System Highlights
                </h2>
                <ul className="space-y-3 bg-white dark:bg-[#0E111A] border border-neutral-200 dark:border-neutral-800 p-6 list-none">
                  {product.highlights.map((highlight, idx) => (
                    <li key={idx} className="text-neutral-800 dark:text-neutral-200 text-base leading-relaxed flex items-start gap-3">
                      <span className="text-neutral-400 font-mono text-xs mt-1.5">—</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* What Is Included */}
              <section>
                <h2 className="font-serif text-2xl font-normal text-neutral-950 dark:text-white tracking-tight mb-6 pb-2 border-b border-neutral-200 dark:border-neutral-800">
                  What&apos;s Included in This Package
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {product.whatIsIncluded.map((item, idx) => (
                    <div 
                      key={idx}
                      className="p-5 bg-white dark:bg-[#0E111A] border border-neutral-200 dark:border-neutral-800"
                    >
                      <span className="text-[10px] font-mono text-neutral-400 block mb-1">
                        Module {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-serif text-base font-semibold text-neutral-900 dark:text-white mb-2">
                        {item.title}
                      </h3>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed font-sans">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Specifications Table */}
              <section>
                <h2 className="font-serif text-2xl font-normal text-neutral-950 dark:text-white tracking-tight mb-6 pb-2 border-b border-neutral-200 dark:border-neutral-800">
                  Technical Specifications
                </h2>
                <div className="overflow-x-auto border border-neutral-200 dark:border-neutral-800">
                  <table className="min-w-full divide-y divide-neutral-200 dark:divide-neutral-800 text-left text-sm font-sans">
                    <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800 bg-white dark:bg-[#0E111A]">
                      <tr>
                        <td className="px-5 py-3 font-mono text-xs text-neutral-500 w-1/3 bg-neutral-50/50 dark:bg-neutral-900/30">
                          File Format
                        </td>
                        <td className="px-5 py-3 text-neutral-900 dark:text-white text-sm">
                          {product.specifications.format}
                        </td>
                      </tr>
                      <tr>
                        <td className="px-5 py-3 font-mono text-xs text-neutral-500 bg-neutral-50/50 dark:bg-neutral-900/30">
                          Software Compatibility
                        </td>
                        <td className="px-5 py-3 text-neutral-900 dark:text-white text-sm">
                          {product.specifications.compatibility}
                        </td>
                      </tr>
                      <tr>
                        <td className="px-5 py-3 font-mono text-xs text-neutral-500 bg-neutral-50/50 dark:bg-neutral-900/30">
                          Delivery Method
                        </td>
                        <td className="px-5 py-3 text-neutral-900 dark:text-white text-sm">
                          {product.specifications.delivery}
                        </td>
                      </tr>
                      <tr>
                        <td className="px-5 py-3 font-mono text-xs text-neutral-500 bg-neutral-50/50 dark:bg-neutral-900/30">
                          Usage Rights
                        </td>
                        <td className="px-5 py-3 text-neutral-900 dark:text-white text-sm">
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
              <div className="sticky top-24 p-6 sm:p-8 bg-white dark:bg-[#0E111A] border border-neutral-200 dark:border-neutral-800 space-y-6">
                
                {/* Price Display */}
                <div className="pb-6 border-b border-neutral-200 dark:border-neutral-800">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] font-semibold text-neutral-500 dark:text-neutral-400 block mb-1">
                    Standard License
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="font-serif text-4xl font-bold text-neutral-950 dark:text-white">
                      ${product.price}
                    </span>
                    <span className="text-xs font-mono text-neutral-400 uppercase">
                      {product.currency} • One-time purchase
                    </span>
                  </div>
                  <p className="text-xs text-neutral-500 mt-2 font-sans">
                    Includes all {product.whatIsIncluded.length} modules, lifetime updates, and commercial license.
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
                    className="w-full flex items-center justify-center py-3.5 bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 font-mono text-xs uppercase tracking-widest font-bold hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors"
                  >
                    Request Early Access &rarr;
                  </a>
                  <p className="text-[11px] font-mono text-neutral-400 text-center mt-2">
                    Automated checkout opens with the next release batch.
                  </p>
                </div>

                {/* Guarantee & Support Badges */}
                <div className="space-y-3 pt-4 border-t border-neutral-100 dark:border-neutral-800/80 text-xs font-sans text-neutral-600 dark:text-neutral-400">
                  <div className="flex items-start gap-2.5">
                    <span className="text-neutral-400 font-mono text-xs">✓</span>
                    <span><strong>Commercial Rights:</strong> Client and internal commercial usage allowed.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="text-neutral-400 font-mono text-xs">✓</span>
                    <span><strong>Direct Support:</strong> Email support provided by the editorial technical team.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="text-neutral-400 font-mono text-xs">✓</span>
                    <span><strong>Zero Subscriptions:</strong> Pay once, own and customize forever.</span>
                  </div>
                </div>

                {/* Inquiries Link */}
                <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800/80 text-center">
                  <Link
                    href="/contact"
                    className="text-xs font-mono text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors"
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
          <section className="py-16 bg-white dark:bg-[#0E111A] border-t border-neutral-200 dark:border-neutral-800 transition-colors">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between pb-4 mb-8 border-b border-neutral-200 dark:border-neutral-800">
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 bg-neutral-950 dark:bg-white" />
                  <h2 className="font-serif text-2xl font-normal text-neutral-950 dark:text-white">
                    Related Digital Resources
                  </h2>
                </div>
                <Link
                  href="/store"
                  className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500 hover:text-neutral-950 dark:hover:text-white transition-colors"
                >
                  View All Products &rarr;
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {relatedProducts.map((rel) => (
                  <ProductCard key={rel.slug} product={rel} />
                ))}
              </div>
            </div>
          </section>
        )}

        <NewsletterSignup />

      </main>

      <Footer />
    </div>
  );
}
