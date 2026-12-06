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
    <div className="sticky top-16 sm:top-[76px] z-30 w-full bg-[#F7F5F0]/95 dark:bg-[#141412]/95 border-b border-[#EAE5DB] dark:border-[#2D2C27] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-12 items-center justify-between gap-4 overflow-x-auto no-scrollbar">

          <div className="hidden sm:flex items-center gap-2 font-heading text-[13px] font-medium shrink-0">
            <Link
              href="/"
              className="text-[#5C5A52] dark:text-[#B9B5AA] hover:text-[#252522] dark:hover:text-[#F7F5F0] transition-colors"
            >
              Home
            </Link>
            <span className="text-[#D4CCC0] dark:border-[#2D2C27]">/</span>
            <Link href="/ai-hub" className="text-[#C87550] font-bold">
              AI Hub
            </Link>
          </div>

          <nav className="flex items-center gap-1.5 shrink-0 py-1" aria-label="AI Hub sections">
            {subnavItems.map((item) => {
              const active = isActive(item.href, item.exact);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-1.5 font-heading text-[13px] font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? "bg-[#252522] dark:bg-[#F7F5F0] text-[#F7F5F0] dark:text-[#252522]"
                      : "text-[#5C5A52] dark:text-[#B9B5AA] hover:text-[#252522] dark:hover:text-[#F7F5F0] hover:bg-[#EAE5DB] dark:hover:bg-[#24231E]"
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
