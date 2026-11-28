import React from "react";
import { DigitalProduct } from "@/data/products";

interface ProductMockupProps {
  product: DigitalProduct;
  variant?: "standard" | "featured" | "detail" | "compact";
}

export default function ProductMockup({ product, variant = "standard" }: ProductMockupProps) {
  const isFeatured = variant === "featured" || variant === "detail";

  // Category-specific editorial mockup designs
  if (product.categorySlug === "creator-templates") {
    return (
      <div className={`relative w-full overflow-hidden bg-neutral-100 dark:bg-[#0D1017] border border-neutral-200/80 dark:border-neutral-800 ${isFeatured ? "h-72 sm:h-96" : "h-56 sm:h-64"}`}>
        {/* Subtle Background Paper Pattern & Grids */}
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-50 via-neutral-100 to-neutral-200/60 dark:from-[#0E1118] dark:via-[#111622] dark:to-[#171D2D]" />

        {/* Editorial Watermark */}
        <div className="absolute -bottom-4 -right-4 select-none pointer-events-none opacity-[0.05] dark:opacity-[0.07] font-serif text-8xl font-black">
          KIT
        </div>

        {/* Mockup Canvas: 16:9 Editorial Presentation Slide Deck */}
        <div className="relative z-10 h-full p-5 sm:p-7 flex flex-col justify-between">
          {/* Top Bar of Slide */}
          <div className="flex items-center justify-between pb-3 border-b border-neutral-300/70 dark:border-neutral-700/70">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-amber-600 dark:bg-amber-400" />
              <span className="text-2xs font-mono uppercase tracking-widest font-bold text-neutral-800 dark:text-neutral-200">
                Editorial Deck • 16:9 Widescreen
              </span>
            </div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              Figma + Canva
            </span>
          </div>

          {/* Slide Body: Editorial Layout Preview */}
          <div className="my-auto py-2">
            <div className="max-w-[85%] border-l-2 border-amber-600 dark:border-amber-400 pl-3 sm:pl-4 mb-3">
              <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400 block">
                Sponsorship Rate Card &amp; Metrics
              </span>
              <h4 className="font-serif text-lg sm:text-2xl font-bold text-neutral-900 dark:text-white leading-tight">
                {product.title}
              </h4>
            </div>

            {/* Micro Layout Bars simulating slide architecture */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 mt-3 pt-3 border-t border-dashed border-neutral-300 dark:border-neutral-800">
              <div className="p-2 border border-neutral-200 dark:border-neutral-800 bg-white/70 dark:bg-black/30">
                <span className="text-[9px] font-mono text-neutral-400 block">Reach</span>
                <span className="text-xs font-mono font-bold text-neutral-900 dark:text-white">125K+</span>
              </div>
              <div className="p-2 border border-neutral-200 dark:border-neutral-800 bg-white/70 dark:bg-black/30">
                <span className="text-[9px] font-mono text-neutral-400 block">Open Rate</span>
                <span className="text-xs font-mono font-bold text-neutral-900 dark:text-white">46.8%</span>
              </div>
              <div className="p-2 border border-neutral-200 dark:border-neutral-800 bg-white/70 dark:bg-black/30">
                <span className="text-[9px] font-mono text-neutral-400 block">CPM Tier</span>
                <span className="text-xs font-mono font-bold text-neutral-900 dark:text-white">$45 - $80</span>
              </div>
            </div>
          </div>

          {/* Slide Footer */}
          <div className="flex items-center justify-between pt-2 border-t border-neutral-300/70 dark:border-neutral-700/70 text-[10px] font-mono text-neutral-500 dark:text-neutral-400">
            <span>Vol. 2026 Specification</span>
            <span className="font-semibold text-neutral-700 dark:text-neutral-300">18 Master Slides</span>
          </div>
        </div>
      </div>
    );
  }

  if (product.categorySlug === "digital-planners") {
    return (
      <div className={`relative w-full overflow-hidden bg-neutral-100 dark:bg-[#0D1017] border border-neutral-200/80 dark:border-neutral-800 ${isFeatured ? "h-72 sm:h-96" : "h-56 sm:h-64"}`}>
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-50 via-neutral-100 to-neutral-200/60 dark:from-[#0E1118] dark:via-[#111622] dark:to-[#171D2D]" />

        {/* Editorial Watermark */}
        <div className="absolute -bottom-4 -right-4 select-none pointer-events-none opacity-[0.05] dark:opacity-[0.07] font-serif text-8xl font-black">
          OS
        </div>

        {/* Mockup Canvas: Notion Workspace Interface */}
        <div className="relative z-10 h-full p-5 sm:p-7 flex flex-col justify-between">
          {/* Top Bar of Workspace */}
          <div className="flex items-center justify-between pb-3 border-b border-neutral-300/70 dark:border-neutral-700/70">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-amber-600 dark:bg-amber-400" />
              <span className="text-2xs font-mono uppercase tracking-widest font-bold text-neutral-800 dark:text-neutral-200">
                Notion Operating System
              </span>
            </div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              Workspace v{product.version}
            </span>
          </div>

          {/* Workspace Body: Database & Unit Economics Table */}
          <div className="my-auto py-2">
            <div className="max-w-[85%] mb-3">
              <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400 block">
                Founders Command Dashboard
              </span>
              <h4 className="font-serif text-lg sm:text-2xl font-bold text-neutral-900 dark:text-white leading-tight">
                {product.title}
              </h4>
            </div>

            {/* Simulated Table rows */}
            <div className="space-y-1.5 text-[10px] font-mono">
              <div className="flex items-center justify-between p-2 border border-neutral-200 dark:border-neutral-800 bg-white/70 dark:bg-black/30">
                <span className="text-neutral-600 dark:text-neutral-400">Cash Runway</span>
                <span className="font-bold text-neutral-900 dark:text-white">14.2 Months Remaining</span>
              </div>
              <div className="flex items-center justify-between p-2 border border-neutral-200 dark:border-neutral-800 bg-white/70 dark:bg-black/30">
                <span className="text-neutral-600 dark:text-neutral-400">LTV : CAC Ratio</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">3.8x (Healthy)</span>
              </div>
              <div className="flex items-center justify-between p-2 border border-neutral-200 dark:border-neutral-800 bg-white/70 dark:bg-black/30">
                <span className="text-neutral-600 dark:text-neutral-400">Sprints Active</span>
                <span className="font-bold text-neutral-900 dark:text-white">PMF Beta Cycle 04</span>
              </div>
            </div>
          </div>

          {/* Workspace Footer */}
          <div className="flex items-center justify-between pt-2 border-t border-neutral-300/70 dark:border-neutral-700/70 text-[10px] font-mono text-neutral-500 dark:text-neutral-400">
            <span>Free &amp; Plus Compatible</span>
            <span className="font-semibold text-neutral-700 dark:text-neutral-300">One-Click Duplicate</span>
          </div>
        </div>
      </div>
    );
  }

  if (product.categorySlug === "pinterest-kits") {
    return (
      <div className={`relative w-full overflow-hidden bg-neutral-100 dark:bg-[#0D1017] border border-neutral-200/80 dark:border-neutral-800 ${isFeatured ? "h-72 sm:h-96" : "h-56 sm:h-64"}`}>
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-50 via-neutral-100 to-neutral-200/60 dark:from-[#0E1118] dark:via-[#111622] dark:to-[#171D2D]" />

        {/* Editorial Watermark */}
        <div className="absolute -bottom-4 -right-4 select-none pointer-events-none opacity-[0.05] dark:opacity-[0.07] font-serif text-8xl font-black">
          PIN
        </div>

        {/* Mockup Canvas: 2:3 Vertical Editorial Pin Composition */}
        <div className="relative z-10 h-full p-5 sm:p-7 flex flex-col justify-between">
          {/* Top Bar */}
          <div className="flex items-center justify-between pb-3 border-b border-neutral-300/70 dark:border-neutral-700/70">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-amber-600 dark:bg-amber-400" />
              <span className="text-2xs font-mono uppercase tracking-widest font-bold text-neutral-800 dark:text-neutral-200">
                2:3 Vertical Pins (1000 × 1500)
              </span>
            </div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              Canva + Figma
            </span>
          </div>

          {/* Pin Composition Preview */}
          <div className="my-auto py-2">
            <div className="max-w-[85%] border-l-2 border-amber-600 dark:border-amber-400 pl-3 sm:pl-4 mb-3">
              <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400 block">
                High-Contrast Scroll Stopper
              </span>
              <h4 className="font-serif text-lg sm:text-2xl font-bold text-neutral-900 dark:text-white leading-tight">
                {product.title}
              </h4>
            </div>

            {/* Graphic Layout Grid simulating 3 pins */}
            <div className="grid grid-cols-3 gap-2 text-center text-[9px] font-mono">
              <div className="p-2.5 border border-neutral-300 dark:border-neutral-700 bg-white/80 dark:bg-neutral-900/60 flex flex-col justify-between h-20 sm:h-24">
                <span className="text-[8px] uppercase tracking-wider text-neutral-400">Layout A</span>
                <span className="font-serif font-bold text-xs text-neutral-900 dark:text-white">Editorial List</span>
                <span className="text-neutral-400">01 — 05</span>
              </div>
              <div className="p-2.5 border border-neutral-300 dark:border-neutral-700 bg-white/80 dark:bg-neutral-900/60 flex flex-col justify-between h-20 sm:h-24">
                <span className="text-[8px] uppercase tracking-wider text-neutral-400">Layout B</span>
                <span className="font-serif font-bold text-xs text-neutral-900 dark:text-white">Case Study</span>
                <span className="text-neutral-400">+142%</span>
              </div>
              <div className="p-2.5 border border-neutral-300 dark:border-neutral-700 bg-white/80 dark:bg-neutral-900/60 flex flex-col justify-between h-20 sm:h-24">
                <span className="text-[8px] uppercase tracking-wider text-neutral-400">Layout C</span>
                <span className="font-serif font-bold text-xs text-neutral-900 dark:text-white">Serif Quote</span>
                <span className="text-neutral-400">&ldquo;Mindset&rdquo;</span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-2 border-t border-neutral-300/70 dark:border-neutral-700/70 text-[10px] font-mono text-neutral-500 dark:text-neutral-400">
            <span>Optimized CTR Architecture</span>
            <span className="font-semibold text-neutral-700 dark:text-neutral-300">30 Pin Templates</span>
          </div>
        </div>
      </div>
    );
  }

  // Default: AI Prompt Bundles
  return (
    <div className={`relative w-full overflow-hidden bg-neutral-100 dark:bg-[#0D1017] border border-neutral-200/80 dark:border-neutral-800 ${isFeatured ? "h-72 sm:h-96" : "h-56 sm:h-64"}`}>
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-neutral-50 via-neutral-100 to-neutral-200/60 dark:from-[#0E1118] dark:via-[#111622] dark:to-[#171D2D]" />

      {/* Editorial Watermark */}
      <div className="absolute -bottom-4 -right-4 select-none pointer-events-none opacity-[0.05] dark:opacity-[0.07] font-serif text-8xl font-black">
        PROMPT
      </div>

      {/* Mockup Canvas: Code / Prompt Architecture Terminal */}
      <div className="relative z-10 h-full p-5 sm:p-7 flex flex-col justify-between">
        {/* Top Bar of Prompt Terminal */}
        <div className="flex items-center justify-between pb-3 border-b border-neutral-300/70 dark:border-neutral-700/70">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-amber-600 dark:bg-amber-400" />
            <span className="text-2xs font-mono uppercase tracking-widest font-bold text-neutral-800 dark:text-neutral-200">
              System Instruction Scaffolds
            </span>
          </div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
            Claude • GPT • Gemini
          </span>
        </div>

        {/* Prompt Body */}
        <div className="my-auto py-2 font-mono">
          <div className="max-w-[85%] mb-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400 block">
              Deterministic Reasoning Directive
            </span>
            <h4 className="font-serif text-lg sm:text-2xl font-bold text-neutral-900 dark:text-white leading-tight">
              {product.title}
            </h4>
          </div>

          {/* Snippet box */}
          <div className="p-2 sm:p-2.5 border border-neutral-200 dark:border-neutral-800 bg-white/70 dark:bg-black/40 text-[10px] space-y-1">
            <div className="text-neutral-400">&lt;system_instructions role=&quot;lead_architect&quot;&gt;</div>
            <div className="text-neutral-700 dark:text-neutral-300 pl-2">
              • enforce_strict_json_schema: true
            </div>
            <div className="text-neutral-700 dark:text-neutral-300 pl-2">
              • mitigate_sycophancy: zero_hallucination_gate
            </div>
            <div className="text-neutral-400">&lt;/system_instructions&gt;</div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-neutral-300/70 dark:border-neutral-700/70 text-[10px] font-mono text-neutral-500 dark:text-neutral-400">
          <span>Raw Markdown + JSON Library</span>
          <span className="font-semibold text-neutral-700 dark:text-neutral-300">50+ System Chains</span>
        </div>
      </div>
    </div>
  );
}
