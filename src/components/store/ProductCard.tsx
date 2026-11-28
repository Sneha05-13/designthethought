import React from "react";
import Link from "next/link";
import { DigitalProduct } from "@/data/products";

interface ProductCardProps {
  product: DigitalProduct;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group flex flex-col bg-white dark:bg-[#0E111A] border border-neutral-200 dark:border-neutral-800 hover:border-neutral-900 dark:hover:border-neutral-100 transition-all duration-200 h-full">
      {/* Product Card Visual Header */}
      <div className="relative p-6 pb-4 border-b border-neutral-100 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-neutral-900/40">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] font-semibold text-neutral-500 dark:text-neutral-400">
            {product.category}
          </span>
          {product.badge && (
            <span className="text-[9px] font-mono uppercase tracking-widest px-2 py-0.5 bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 font-bold">
              {product.badge}
            </span>
          )}
        </div>

        {/* Product Visual Identifier Badge */}
        <div className="py-4 flex items-center justify-center">
          <div className="w-12 h-12 rounded-xs border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 flex items-center justify-center text-neutral-800 dark:text-neutral-200 font-mono text-xs font-bold group-hover:scale-105 transition-transform duration-200 shadow-2xs">
            {product.categorySlug === "creator-templates" && "KIT"}
            {product.categorySlug === "digital-planners" && "OS"}
            {product.categorySlug === "pinterest-kits" && "PIN"}
            {product.categorySlug === "ai-prompt-bundles" && "AI"}
          </div>
        </div>

        <div className="text-[11px] font-mono text-neutral-400 dark:text-neutral-500 text-center">
          {product.format}
        </div>
      </div>

      {/* Card Content */}
      <div className="flex-1 p-6 flex flex-col justify-between">
        <div>
          <h3 className="font-serif text-lg sm:text-xl font-medium tracking-tight text-neutral-950 dark:text-neutral-50 mb-2 group-hover:underline underline-offset-4 transition-colors">
            <Link href={`/store/${product.slug}`}>
              {product.title}
            </Link>
          </h3>
          <p className="font-serif italic text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2 mb-4 leading-relaxed">
            {product.subtitle}
          </p>
        </div>

        {/* Pricing & Action */}
        <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800/80 flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400">
              One-Time Price
            </span>
            <span className="font-serif text-xl font-bold text-neutral-950 dark:text-white leading-tight">
              ${product.price}
              <span className="text-xs font-mono font-normal text-neutral-400 ml-1">{product.currency}</span>
            </span>
          </div>

          <Link
            href={`/store/${product.slug}`}
            className="px-3.5 py-2 bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 text-xs font-mono uppercase tracking-wider font-semibold hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors shrink-0"
          >
            View Product &rarr;
          </Link>
        </div>
      </div>
    </article>
  );
}
