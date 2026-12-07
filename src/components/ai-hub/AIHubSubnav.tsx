"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const subnavItems = [
  { label: "Overview", href: "/ai-hub", exact: true },
  { label: "AI Tools", href: "/ai-hub/tools", exact: false },
  { label: "AI Explained", href: "/ai-hub/basics", exact: false },
  { label: "Applications & Guides", href: "/ai-hub/guides", exact: false },
  { label: "Experiments", href: "/ai-hub/experiences", exact: false },
];

export default function AIHubSubnav() {
  const pathname = usePathname();

  const isActive = (href: string, exact: boolean) => {
    if (exact) return pathname === href;
    return pathname.startsWith(href);
  };

  return (
    <div className="w-full px-3 sm:px-6 lg:px-8 pt-3">
      <div className="w-full max-w-[1600px] mx-auto rounded-full border border-[#BDC7D8] dark:border-[#242C40] bg-[#E2E7F0] dark:bg-[#131926] px-4 sm:px-6 py-2 transition-colors">
        <div className="flex items-center justify-between gap-4 overflow-x-auto no-scrollbar">
          <div className="hidden sm:flex items-center gap-2 font-mono text-xs font-medium shrink-0">
            <Link
              href="/"
              className="text-[#4C566E] dark:text-[#9BA6BE] hover:text-[#2B4EFF] transition-colors"
            >
              Home
            </Link>
            <span className="text-[#AEB8CB] dark:text-[#2A334B]">/</span>
            <Link href="/ai-hub" className="text-[#2B4EFF] dark:text-[#5D7BFF] font-bold">
              AI Hub
            </Link>
          </div>

          <nav className="flex items-center gap-1.5 shrink-0" aria-label="AI Hub sections">
            {subnavItems.map((item) => {
              const active = isActive(item.href, item.exact);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3.5 py-1.5 rounded-full font-heading text-xs font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? "bg-[#172033] dark:bg-[#2B4EFF] text-white"
                      : "text-[#4C566E] dark:text-[#A9B3C9] hover:text-[#172033] dark:hover:text-[#F5F6FA] hover:bg-white/60 dark:hover:bg-[#1D2538]"
                  }`}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
}
