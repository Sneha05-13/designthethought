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
    <div className="sticky top-16 sm:top-[74px] z-30 w-full bg-[#F8F7F3]/95 dark:bg-[#141412]/95 border-b border-[#E7E3DB] dark:border-[#2B2924] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-12 items-center justify-between gap-4 overflow-x-auto no-scrollbar">

          <div className="hidden sm:flex items-center gap-2 font-heading text-[13px] font-medium shrink-0">
            <Link
              href="/"
              className="text-[#5E5B54] dark:text-[#B5B1A8] hover:text-[#252522] dark:hover:text-[#F2EFE9] transition-colors"
            >
              Home
            </Link>
            <span className="text-[#E7E3DB] dark:text-[#2B2924]">/</span>
            <Link href="/ai-hub" className="text-[#C87550] font-semibold">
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
                  className={`px-3 py-1.5 rounded-[4px] font-heading text-[13px] font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? "bg-[#252522] dark:bg-[#F2EFE9] text-[#F8F7F3] dark:text-[#141412]"
                      : "text-[#5E5B54] dark:text-[#B5B1A8] hover:text-[#252522] dark:hover:text-[#F2EFE9] hover:bg-[#EEEAE2] dark:hover:bg-[#24221E]"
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
