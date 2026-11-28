import React from "react";
import Link from "next/link";
import { DigitalProduct } from "@/data/products";
import ProductMockup from "@/components/store/ProductMockup";

interface ProductCardProps {
  product: DigitalProduct;
  featured?: boolean;
  variant?: "standard" | "featured" | "horizontal";
  index?: number;
}

export default function ProductCard({
  product,
  featured = false,
  variant,
  index
}: ProductCardProps) {
  const cardVariant = variant || (featured ? "featured" : "standard");

  // 1. FEATURED SPREAD (For lead curated release, matching Lead Editorial Story on homepage)
  if (cardVariant === "featured") {
    return (
      <article className="group relative border border-neutral-200/90 dark:border-neutral-800/80 bg-white dark:bg-[#11141E] p-6 sm:p-8 lg:p-10 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors duration-300">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

          {/* Cover Presentation / Mockup Canvas (5 Cols) */}
          <div className="lg:col-span-5 w-full">
            <Link href={`/store/${product.slug}`} className="block">
              <ProductMockup product={product} variant="featured" />
            </Link>
          </div>

          {/* Editorial Content (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Monospace Metadata Line */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-2xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400 mb-3">
              <span className="flex items-center gap-1.5 font-bold text-neutral-900 dark:text-white">
                <span className="w-1.5 h-1.5 bg-amber-600 dark:bg-amber-400" />
                {product.category}
              </span>
              <span>•</span>
              <span>Version {product.version}</span>
              <span>•</span>
              <span className="text-amber-700 dark:text-amber-400 font-bold">{product.badge || "Flagship"}</span>
            </div>

            {/* Title */}
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-neutral-950 dark:text-neutral-50 tracking-tight leading-[1.2] mb-3 group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors">
              <Link href={`/store/${product.slug}`}>
                {product.title}
              </Link>
            </h2>

            {/* Editorial Synopsis */}
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed font-normal mb-5 line-clamp-3">
              {product.description}
            </p>

            {/* Feature Highlights Pills */}
            <div className="flex flex-wrap gap-2 mb-6">
              {product.highlights.slice(0, 3).map((item, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/60 text-2xs font-mono text-neutral-700 dark:text-neutral-300"
                >
                  ✓ {item}
                </span>
              ))}
            </div>

            {/* Pricing & Call to Action Bar */}
            <div className="pt-4 border-t border-neutral-200/80 dark:border-neutral-800/80 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-3xl font-bold text-neutral-950 dark:text-white">
                  ${product.price}
                </span>
                <span className="text-xs font-mono text-neutral-500 uppercase">
                  {product.currency} • One-Time Access
                </span>
              </div>

              <Link
                href={`/store/${product.slug}`}
                className="px-5 py-2.5 bg-neutral-950 dark:bg-neutral-50 text-white dark:text-neutral-950 text-xs font-mono uppercase tracking-wider font-bold hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors flex items-center gap-2"
              >
                <span>View Full Toolkit</span>
                <span>&rarr;</span>
              </Link>
            </div>
          </div>

        </div>
      </article>
    );
  }

  // 2. HORIZONTAL COMPACT SPREAD (For sidebars / Briefing stacks)
  if (cardVariant === "horizontal") {
    return (
      <article className="group relative border border-neutral-200/80 dark:border-neutral-800/80 bg-white dark:bg-[#11141E] p-4 sm:p-5 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors duration-200">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 text-2xs font-mono uppercase tracking-widest text-neutral-500 mb-1.5">
              {index !== undefined && (
                <span className="font-mono text-xs font-bold text-amber-600 dark:text-amber-400">
                  {String(index + 1).padStart(2, "0")}
                </span>
              )}
              <span className="font-bold text-neutral-800 dark:text-neutral-200">{product.category}</span>
              <span>•</span>
              <span>{product.format.split("&")[0]}</span>
            </div>

            <h3 className="font-serif text-base sm:text-lg font-bold text-neutral-950 dark:text-white leading-snug group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors mb-1">
              <Link href={`/store/${product.slug}`}>
                {product.title}
              </Link>
            </h3>

            <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-1">
              {product.subtitle}
            </p>
          </div>

          <div className="shrink-0 flex items-center gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-neutral-100 dark:border-neutral-800 w-full sm:w-auto justify-between sm:justify-end">
            <span className="font-serif text-lg font-bold text-neutral-950 dark:text-white">
              ${product.price}
            </span>
            <Link
              href={`/store/${product.slug}`}
              className="px-3 py-1.5 border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-900 text-2xs font-mono uppercase tracking-wider font-semibold text-neutral-800 dark:text-neutral-200 hover:border-neutral-900 dark:hover:border-neutral-100 transition-colors"
            >
              View &rarr;
            </Link>
          </div>
        </div>
      </article>
    );
  }

  // 3. STANDARD EDITORIAL PRODUCT CARD (Default 3-Col / 2-Col Grid)
  return (
    <article className="group flex flex-col bg-white dark:bg-[#11141E] border border-neutral-200/90 dark:border-neutral-800/80 hover:border-neutral-400 dark:hover:border-neutral-600 transition-all duration-300 h-full">

      {/* Visual Mockup Header */}
      <div className="relative">
        <Link href={`/store/${product.slug}`} className="block">
          <ProductMockup product={product} variant="standard" />
        </Link>
      </div>

      {/* Card Editorial Body */}
      <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between">
        <div>
          {/* Metadata Kicker */}
          <div className="flex items-center justify-between text-2xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400 mb-3">
            <span className="flex items-center gap-1.5 font-bold text-neutral-800 dark:text-neutral-200">
              <span className="w-1.5 h-1.5 bg-amber-600 dark:bg-amber-400" />
              {product.category}
            </span>
            <span className="text-neutral-400 dark:text-neutral-500">
              v{product.version}
            </span>
          </div>

          {/* Heading */}
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-neutral-950 dark:text-white tracking-tight leading-snug mb-2 group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors">
            <Link href={`/store/${product.slug}`}>
              {product.title}
            </Link>
          </h3>

          {/* Synopsis */}
          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2 leading-relaxed mb-4">
            {product.subtitle}
          </p>

          {/* Format Specification Tag */}
          <div className="mb-4">
            <span className="inline-block text-[10px] font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400 px-2 py-0.5 border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/60">
              {product.format}
            </span>
          </div>
        </div>

        {/* Pricing & Action Bar */}
        <div className="pt-4 border-t border-neutral-200/80 dark:border-neutral-800/80 flex items-center justify-between gap-3">
          <div className="flex flex-col">
            <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400">
              One-Time Price
            </span>
            <span className="font-serif text-2xl font-bold text-neutral-950 dark:text-white leading-tight">
              ${product.price}
              <span className="text-2xs font-mono font-normal text-neutral-400 ml-1">
                {product.currency}
              </span>
            </span>
          </div>

          <Link
            href={`/store/${product.slug}`}
            className="px-3.5 py-2 border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-900 hover:bg-neutral-950 hover:text-white hover:border-neutral-950 dark:hover:bg-neutral-100 dark:hover:text-neutral-950 dark:hover:border-neutral-100 text-2xs font-mono uppercase tracking-wider font-bold text-neutral-900 dark:text-neutral-100 transition-colors flex items-center gap-1.5 shrink-0"
          >
            <span>View Toolkit</span>
            <span>&rarr;</span>
          </Link>
        </div>

      </div>
    </article>
  );
}
