import React from "react";
import type { ServiceVisualKey } from "@/data/servicesData";

/**
 * Hero editorial visual illustrating the progression from an initial wireframe
 * sketch to a structured, finished digital interface.
 */
export function SketchToDesignHeroVisual() {
  return (
    <div
      className="relative rounded-[12px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] p-5 sm:p-6 shadow-[0_8px_28px_rgba(40,61,80,0.05)]"
      aria-label="Visual concept showing an early wireframe sketch becoming a polished interface"
    >
      {/* Top Window Chrome */}
      <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#DCE8F1] dark:border-[#24384A]">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#DCE8F1] dark:bg-[#24384A]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#A9CCE5] dark:bg-[#33536D]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#527D9D] dark:bg-[#7DAAC9]" />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#527D9D] dark:text-[#7DAAC9] font-semibold">
          Sketch &rarr; Finished Product
        </span>
      </div>

      {/* Two-Stage Grid: Left Sketch -> Right Finished UI */}
      <div className="grid grid-cols-1 sm:grid-cols-11 gap-4 items-stretch">
        {/* Stage 1: Rough Sketch / Wireframe */}
        <div className="sm:col-span-5 rounded-[8px] border border-dashed border-[#A9CCE5] dark:border-[#3E6482] bg-[#F4F9FD] dark:bg-[#0F1821] p-4 flex flex-col justify-between">
          <div>
            <span className="inline-block font-mono text-[10px] uppercase tracking-[0.1em] text-[#687A89] dark:text-[#9BB0C2] font-semibold mb-3">
              01 · Rough Idea
            </span>
            {/* Dashed wireframe skeleton */}
            <div className="space-y-2.5">
              <div className="h-3 w-20 rounded border border-dashed border-[#A9CCE5] dark:border-[#3E6482]" />
              <div className="h-5 w-full rounded border border-dashed border-[#527D9D]/60 dark:border-[#7DAAC9]/50 bg-[#EAF3FA]/60 dark:bg-[#13222F]" />
              <div className="h-3 w-4/5 rounded border border-dashed border-[#A9CCE5] dark:border-[#3E6482]" />
              <div className="grid grid-cols-2 gap-2 pt-2">
                <div className="h-12 rounded border border-dashed border-[#A9CCE5] dark:border-[#3E6482] flex items-center justify-center">
                  <span className="font-mono text-[9px] text-[#687A89] dark:text-[#9BB0C2]">
                    Layout
                  </span>
                </div>
                <div className="h-12 rounded border border-dashed border-[#A9CCE5] dark:border-[#3E6482] flex items-center justify-center">
                  <span className="font-mono text-[9px] text-[#687A89] dark:text-[#9BB0C2]">
                    Notes
                  </span>
                </div>
              </div>
            </div>
          </div>
          <p className="mt-4 pt-3 border-t border-dashed border-[#DCE8F1] dark:border-[#24384A] text-[11px] font-mono text-[#687A89] dark:text-[#9BB0C2]">
            Wireframe &amp; goals
          </p>
        </div>

        {/* Connector Column */}
        <div className="sm:col-span-1 flex sm:flex-col items-center justify-center py-1">
          <div className="w-7 h-7 rounded-full border border-[#A9CCE5] dark:border-[#3E6482] bg-[#EAF3FA] dark:bg-[#13222F] flex items-center justify-center text-[#527D9D] dark:text-[#7DAAC9] font-mono text-xs font-bold">
            <span className="hidden sm:inline">&rarr;</span>
            <span className="sm:hidden">&darr;</span>
          </div>
        </div>

        {/* Stage 2: Polished Interface */}
        <div className="sm:col-span-5 rounded-[8px] border border-[#A9CCE5] dark:border-[#3E6482] bg-[#FFFFFF] dark:bg-[#15212C] p-4 flex flex-col justify-between shadow-xs">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#527D9D] dark:text-[#7DAAC9] font-semibold">
                02 · Crafted UI
              </span>
              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#D3E8F7] dark:bg-[#1E3346] text-[#283D50] dark:text-[#EAF2F8] font-bold">
                Ready
              </span>
            </div>

            <div className="space-y-2.5">
              <div className="h-2.5 w-16 rounded-full bg-[#527D9D]/25 dark:bg-[#7DAAC9]/30" />
              <div className="h-5 w-full rounded-[4px] bg-[#283D50] dark:bg-[#EAF2F8] flex items-center px-2">
                <span className="h-1.5 w-20 rounded-full bg-[#FFFFFF]/80 dark:bg-[#0F1821]/80" />
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <div className="p-2 rounded-[5px] bg-[#EAF3FA] dark:bg-[#13222F] border border-[#DCE8F1] dark:border-[#24384A]">
                  <div className="w-4 h-4 rounded bg-[#527D9D] dark:bg-[#7DAAC9] mb-1.5" />
                  <div className="h-1.5 w-10 rounded bg-[#283D50]/70 dark:bg-[#EAF2F8]/70 mb-1" />
                  <div className="h-1.5 w-7 rounded bg-[#687A89]/40" />
                </div>
                <div className="p-2 rounded-[5px] bg-[#F4F9FD] dark:bg-[#0F1821] border border-[#DCE8F1] dark:border-[#24384A]">
                  <div className="w-4 h-4 rounded bg-[#A9CCE5] dark:bg-[#33536D] mb-1.5" />
                  <div className="h-1.5 w-10 rounded bg-[#283D50]/70 dark:bg-[#EAF2F8]/70 mb-1" />
                  <div className="h-1.5 w-8 rounded bg-[#687A89]/40" />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#DCE8F1] dark:border-[#24384A] flex items-center justify-between">
            <span className="text-[11px] font-heading font-semibold text-[#283D50] dark:text-[#EAF2F8]">
              Polished &amp; Responsive
            </span>
            <span className="w-10 h-3 rounded-full bg-[#527D9D] dark:bg-[#7DAAC9]" />
          </div>
        </div>
      </div>

      {/* Bottom Capabilities Strip */}
      <div className="mt-4 pt-3.5 border-t border-[#DCE8F1] dark:border-[#24384A] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#687A89] dark:text-[#9BB0C2]">
        <span>Websites · Landing Pages</span>
        <span>Canva Kits · UI Systems</span>
      </div>
    </div>
  );
}

/**
 * Clean architectural mockup thumbnail tailored to each of the four service
 * categories so each card carries an immediately meaningful domain visual.
 */
export function ServiceCategoryVisual({ type }: { type: ServiceVisualKey }) {
  if (type === "website") {
    return (
      <div
        className="w-full h-36 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] p-3.5 flex flex-col justify-between overflow-hidden"
        aria-hidden="true"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#527D9D]/50" />
            <span className="h-2 w-14 rounded bg-[#283D50]/20 dark:bg-[#EAF2F8]/20" />
          </div>
          <div className="flex gap-1.5">
            <span className="h-1.5 w-6 rounded bg-[#687A89]/25" />
            <span className="h-1.5 w-6 rounded bg-[#687A89]/25" />
            <span className="h-1.5 w-6 rounded bg-[#527D9D]/60" />
          </div>
        </div>
        <div className="grid grid-cols-12 gap-2 items-end my-auto">
          <div className="col-span-7 space-y-1.5">
            <div className="h-2.5 w-full rounded bg-[#283D50] dark:bg-[#EAF2F8]" />
            <div className="h-2 w-4/5 rounded bg-[#527D9D]/50" />
            <div className="h-4 w-16 rounded-[3px] bg-[#527D9D] dark:bg-[#7DAAC9] mt-1" />
          </div>
          <div className="col-span-5 h-16 rounded-[5px] border border-[#A9CCE5] dark:border-[#3E6482] bg-[#FFFFFF] dark:bg-[#15212C] p-2 space-y-1.5">
            <div className="h-1.5 w-8 rounded bg-[#527D9D]/60" />
            <div className="h-7 rounded-[3px] bg-[#EAF3FA] dark:bg-[#13222F]" />
          </div>
        </div>
      </div>
    );
  }

  if (type === "landing") {
    return (
      <div
        className="w-full h-36 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] p-3.5 flex flex-col items-center justify-center gap-2.5 overflow-hidden"
        aria-hidden="true"
      >
        <span className="px-2 py-0.5 rounded-full bg-[#D3E8F7] dark:bg-[#1E3346] text-[9px] font-mono font-bold text-[#283D50] dark:text-[#EAF2F8]">
          Hero + Focused CTA
        </span>
        <div className="h-3 w-40 rounded bg-[#283D50] dark:bg-[#EAF2F8]" />
        <div className="h-2 w-52 max-w-full rounded bg-[#687A89]/35" />
        <div className="flex items-center gap-2 pt-1">
          <span className="h-5 w-20 rounded-[4px] bg-[#527D9D] dark:bg-[#7DAAC9]" />
          <span className="h-5 w-16 rounded-[4px] border border-[#A9CCE5] dark:border-[#3E6482] bg-[#FFFFFF] dark:bg-[#15212C]" />
        </div>
      </div>
    );
  }

  if (type === "canva") {
    return (
      <div
        className="w-full h-36 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] p-3.5 grid grid-cols-3 gap-2.5 overflow-hidden"
        aria-hidden="true"
      >
        <div className="rounded-[5px] border border-[#A9CCE5] dark:border-[#3E6482] bg-[#FFFFFF] dark:bg-[#15212C] p-2 flex flex-col justify-between">
          <div className="h-8 rounded-[3px] bg-[#D3E8F7] dark:bg-[#1E3346]" />
          <div className="space-y-1">
            <div className="h-1.5 w-full rounded bg-[#283D50]/70 dark:bg-[#EAF2F8]/70" />
            <div className="h-1.5 w-2/3 rounded bg-[#687A89]/40" />
          </div>
        </div>
        <div className="rounded-[5px] border border-[#527D9D]/50 bg-[#EAF3FA] dark:bg-[#13222F] p-2 flex flex-col justify-between">
          <span className="text-[9px] font-mono font-bold text-[#527D9D] dark:text-[#7DAAC9]">
            Aa
          </span>
          <div className="space-y-1">
            <div className="h-2 w-full rounded bg-[#527D9D]" />
            <div className="h-1.5 w-4/5 rounded bg-[#283D50]/30 dark:bg-[#EAF2F8]/30" />
          </div>
          <div className="flex gap-1">
            <span className="w-3 h-3 rounded-full bg-[#283D50] dark:bg-[#EAF2F8]" />
            <span className="w-3 h-3 rounded-full bg-[#527D9D]" />
            <span className="w-3 h-3 rounded-full bg-[#A9CCE5]" />
          </div>
        </div>
        <div className="rounded-[5px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] p-2 flex flex-col justify-between">
          <div className="space-y-1">
            <div className="h-1.5 w-full rounded bg-[#283D50]/60 dark:bg-[#EAF2F8]/60" />
            <div className="h-1.5 w-full rounded bg-[#687A89]/30" />
            <div className="h-1.5 w-3/4 rounded bg-[#687A89]/30" />
          </div>
          <div className="h-4 w-full rounded-[3px] bg-[#E5F1FA] dark:bg-[#172837]" />
        </div>
      </div>
    );
  }

  return (
    <div
      className="w-full h-36 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] p-3.5 grid grid-cols-12 gap-2.5 overflow-hidden"
      aria-hidden="true"
    >
      <div className="col-span-3 rounded-[5px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] p-2 space-y-2">
        <div className="h-2 w-full rounded bg-[#527D9D]/70" />
        <div className="h-1.5 w-4/5 rounded bg-[#687A89]/30" />
        <div className="h-1.5 w-full rounded bg-[#687A89]/30" />
        <div className="h-1.5 w-3/5 rounded bg-[#687A89]/30" />
      </div>
      <div className="col-span-6 rounded-[5px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] p-2.5 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="h-2 w-12 rounded bg-[#283D50]/75 dark:bg-[#EAF2F8]/75" />
          <span className="h-3 w-8 rounded bg-[#D3E8F7] dark:bg-[#1E3346]" />
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          <div className="h-10 rounded-[3px] bg-[#EAF3FA] dark:bg-[#13222F]" />
          <div className="h-10 rounded-[3px] bg-[#F4F9FD] dark:bg-[#0F1821] border border-[#DCE8F1] dark:border-[#24384A]" />
        </div>
      </div>
      <div className="col-span-3 rounded-[8px] border border-[#A9CCE5] dark:border-[#3E6482] bg-[#FFFFFF] dark:bg-[#15212C] p-2 flex flex-col justify-between">
        <div className="w-6 h-1 rounded-full bg-[#DCE8F1] dark:bg-[#24384A] mx-auto" />
        <div className="space-y-1">
          <div className="h-6 rounded-[3px] bg-[#D3E8F7] dark:bg-[#1E3346]" />
          <div className="h-1.5 w-full rounded bg-[#687A89]/30" />
        </div>
        <div className="h-3 w-full rounded-[3px] bg-[#527D9D]" />
      </div>
    </div>
  );
}
