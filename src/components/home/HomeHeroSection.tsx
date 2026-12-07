"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Calendar, Clock, Cpu, FileText, Compass, BookOpen, Sparkles, Layers } from "lucide-react";
import HeroTechGraphic from "@/components/home/HeroTechGraphic";
import HeroLatticeVisual from "@/components/home/HeroLatticeVisual";

export interface HeroSpotlightItem {
  slug: string;
  href: string;
  categoryLabel: string;
  title: string;
  description: string;
  publishedDate: string;
  readTime: string;
}

interface HomeHeroSectionProps {
  spotlights: HeroSpotlightItem[];
  totalArticles: number;
  totalTools: number;
  pillarsCount: number;
}

export default function HomeHeroSection({
  spotlights,
  totalArticles,
  totalTools,
  pillarsCount,
}: HomeHeroSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = spotlights[activeIdx] || spotlights[0];

  const quickDestinations = [
    { href: "/ai-hub", label: "AI Hub", icon: Cpu },
    { href: "/tech-articles", label: "Tech Articles", icon: FileText },
    { href: "/my-journey", label: "My Journey", icon: Compass },
    { href: "/learn", label: "Study Library", icon: BookOpen },
  ];

  return (
    <section className="relative w-full overflow-hidden px-4 sm:px-7 lg:px-10 pt-6 pb-8 sm:pb-10 lg:pb-12">
      {/* Top-Left Interactive Lens Switcher (A | B Pills matching reference) */}
      <div className="flex items-center justify-between gap-3 mb-6 lg:mb-2">
        <div
          className="inline-flex items-center p-0.5 rounded-full bg-[#172033] dark:bg-[#0D111C] border border-[#28334C]"
          role="group"
          aria-label="Featured spotlight selector"
        >
          {spotlights.slice(0, 2).map((item, idx) => {
            const label = idx === 0 ? "A" : "B";
            const isSelected = activeIdx === idx;
            return (
              <button
                key={item.slug}
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-pressed={isSelected}
                aria-label={`Spotlight ${label}: ${item.categoryLabel}`}
                className={`w-7 h-7 rounded-full font-heading text-[11px] font-bold transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-[#FFFFFF] text-[#172033]"
                    : "text-[#B6C0D4] hover:text-white"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <span className="hidden sm:inline-block font-mono text-[11px] text-[#535E75] dark:text-[#9BA6BE]">
          Interactive Neural Dispatch · Design The Thought
        </span>
      </div>

      {/* Main 3-Zone Reference Grid (Strict min-w-0 containment preventing horizontal overflow) */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center lg:items-stretch relative">
        {/* LEFT ZONE — Oversized Expressive Editorial Headline & Bottom CTA Row */}
        <div className="lg:col-span-5 min-w-0 relative z-20 flex flex-col justify-end lg:pb-4 pt-2 lg:pt-14">
          <div className="mb-4">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full border border-[#B0BCCF] dark:border-[#2C374F] bg-white/35 dark:bg-[#192133]/70 font-heading text-[11px] font-semibold text-[#172033] dark:text-[#DCE4F5]">
              Creative Technology Publication
            </span>
          </div>

          <h1 className="font-heading text-[36px] sm:text-[48px] lg:text-[50px] xl:text-[58px] font-bold tracking-[-0.035em] text-[#172033] dark:text-[#F5F6FA] leading-[1.04] mb-7">
            Ideas shaped
            <br />
            by artificial
            <br />
            intelligence
          </h1>

          <div className="flex flex-col sm:flex-row sm:items-center gap-5 pt-2">
            <p className="text-[13px] text-[#3F4A61] dark:text-[#A9B3C9] leading-[1.6] max-w-[270px]">
              Independent research exploring artificial intelligence, creative technology, software design, and hands-on engineering notes.
            </p>

            <Link
              href="/tech-articles"
              className="shrink-0 w-fit inline-flex items-center gap-2.5 h-11 px-6 rounded-full bg-[#FFFFFF] dark:bg-[#2B4EFF] text-[#172033] dark:text-white font-heading text-xs font-bold shadow-[0_6px_20px_rgba(22,30,52,0.08)] hover:bg-[#172033] hover:text-white dark:hover:bg-[#5D7BFF] transition-colors"
            >
              <span>Explore Articles</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* CENTER ZONE — Large 3D Sculptural Visual + Floating Translucent Elements */}
        <div className="lg:col-span-4 min-w-0 relative flex flex-col items-center justify-center min-h-[320px] sm:min-h-[400px] lg:min-h-[480px]">
          <div className="relative w-full max-w-[440px] flex items-center justify-center">
            <HeroTechGraphic />

            {/* Floating Glassmorphic Badge 1 (Top-Left of Core) */}
            <div className="hidden sm:flex flex-col items-center justify-center absolute top-[10%] left-[2%] z-20 px-4 py-3 rounded-2xl bg-white/60 dark:bg-[#192235]/80 backdrop-blur-md border border-white/80 dark:border-[#34415E] shadow-[0_12px_30px_rgba(20,30,52,0.08)]">
              <div className="flex items-center gap-1 text-[10px] font-heading font-semibold text-[#455068] dark:text-[#A9B4CA] mb-0.5">
                <Layers className="w-3 h-3 text-[#2B4EFF]" />
                <span>Articles</span>
              </div>
              <span className="font-heading text-2xl font-extrabold text-[#172033] dark:text-white leading-none">
                {totalArticles}
              </span>
            </div>

            {/* Floating Glassmorphic Card 2 (Bottom-Right of Core) */}
            <div className="hidden sm:flex flex-col items-center absolute bottom-[10%] right-[2%] z-20 px-4 py-3 rounded-2xl bg-white/50 dark:bg-[#192235]/75 backdrop-blur-md border border-white/75 dark:border-[#34415E] shadow-[0_12px_30px_rgba(20,30,52,0.08)]">
              <span className="font-heading text-[10px] font-semibold text-[#3C475E] dark:text-[#B8C2D8] mb-2">
                Knowledge ecosystem
              </span>
              <div className="flex items-center gap-2.5 text-[11px] font-heading font-semibold text-[#172033] dark:text-white whitespace-nowrap">
                <span>{totalTools} AI Tools</span>
                <span className="w-7 h-7 rounded-full bg-[#2B4EFF] text-white flex items-center justify-center shadow-xs shrink-0">
                  <Sparkles className="w-3.5 h-3.5" />
                </span>
                <span>{pillarsCount} Desks</span>
              </div>
            </div>
          </div>

          {/* Small Circular Destination Controls at Bottom of Center Zone */}
          <div className="relative z-20 mt-2 lg:mt-auto lg:pt-4 flex flex-wrap items-center justify-center lg:justify-end gap-2 w-full">
            {quickDestinations.map((dest) => {
              const Icon = dest.icon;
              return (
                <Link
                  key={dest.href}
                  href={dest.href}
                  aria-label={dest.label}
                  title={dest.label}
                  className="w-9 h-9 rounded-full border border-[#B0BCCF] dark:border-[#2E3952] bg-white/25 dark:bg-[#192133]/75 text-[#222C40] dark:text-[#DCE4F5] hover:bg-[#FFFFFF] hover:border-[#2B4EFF] hover:text-[#2B4EFF] flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </Link>
              );
            })}
          </div>
        </div>

        {/* RIGHT ZONE — Tall Vertical Rounded Featured Editorial Panel */}
        {current && (
          <aside className="lg:col-span-3 min-w-0 relative z-20 flex">
            <div className="w-full rounded-[26px] border border-[#B5C0D2] dark:border-[#283248] bg-[#DCE2EC]/75 dark:bg-[#161D2C]/90 p-5 flex flex-col justify-between shadow-[0_12px_36px_rgba(20,30,52,0.06)] hover:border-[#2B4EFF] transition-colors">
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span className="font-heading text-[11px] font-semibold text-[#48536B] dark:text-[#9BA6BE]">
                    {current.categoryLabel}
                  </span>
                  <Link
                    href={current.href}
                    aria-label={`Read featured article: ${current.title}`}
                    className="w-10 h-10 rounded-full bg-[#FFFFFF] dark:bg-[#222B3E] text-[#172033] dark:text-white hover:bg-[#2B4EFF] hover:text-white flex items-center justify-center shadow-xs transition-colors shrink-0"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>

                <h2 className="font-heading text-[21px] sm:text-[22px] font-bold text-[#172033] dark:text-[#F5F6FA] leading-[1.2] mb-3">
                  <Link
                    href={current.href}
                    className="hover:text-[#2B4EFF] dark:hover:text-[#5D7BFF] transition-colors"
                  >
                    {current.title}
                  </Link>
                </h2>

                <p className="text-[12.5px] text-[#455068] dark:text-[#A9B3C9] leading-[1.58] line-clamp-4 mb-4">
                  {current.description}
                </p>

                <div className="flex flex-wrap items-center gap-3.5 text-[11px] font-heading text-[#4D5870] dark:text-[#9BA6BE] mb-5">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {current.publishedDate}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {current.readTime}
                  </span>
                </div>
              </div>

              <Link href={current.href} className="block group" aria-label={`Open ${current.title}`}>
                <HeroLatticeVisual />
              </Link>
            </div>
          </aside>
        )}
      </div>
    </section>
  );
}
