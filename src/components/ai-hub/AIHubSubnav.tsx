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
    <div className="w-full border-b border-[#DCE8F1] dark:border-[#24384A] bg-[#EAF3FA] dark:bg-[#13222F] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-2.5 flex items-center justify-between gap-4 overflow-x-auto no-scrollbar">
        <div className="hidden sm:flex items-center gap-2 font-mono text-xs font-medium shrink-0">
          <Link
            href="/"
            className="text-[#687A89] dark:text-[#9BB0C2] hover:text-[#527D9D] transition-colors"
          >
            Home
          </Link>
          <span className="text-[#A9CCE5] dark:text-[#33536D]">/</span>
          <Link href="/ai-hub" className="text-[#527D9D] dark:text-[#7DAAC9] font-bold">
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
                className={`px-3.5 py-1.5 rounded-[6px] font-heading text-xs font-semibold transition-colors whitespace-nowrap ${
                  active
                    ? "bg-[#283D50] dark:bg-[#527D9D] text-white"
                    : "text-[#687A89] dark:text-[#9BB0C2] hover:text-[#283D50] dark:hover:text-[#EAF2F8] hover:bg-[#FFFFFF]/70 dark:hover:bg-[#15212C]"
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
  );
}
