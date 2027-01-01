"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const subnavItems = [
  { label: "Overview", href: "/ai-hub", exact: true },
  { label: "AI Tools", href: "/ai-hub/tools", exact: false },
  { label: "AI Explained", href: "/ai-hub/basics", exact: false },
  { label: "Applications & Guides", href: "/ai-hub/guides", exact: false },
  { label: "Build Logs", href: "/my-journey", exact: false },
];

export default function AIHubSubnav() {
  const pathname = usePathname();

  const isActive = (href: string, exact: boolean) => {
    if (exact) return pathname === href;
    return pathname.startsWith(href);
  };

  return (
    <div className="w-full border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-50/80 dark:bg-slate-900/60 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-4 overflow-x-auto no-scrollbar">
        <div className="hidden sm:flex items-center gap-2 text-xs font-medium shrink-0">
          <Link
            href="/"
            className="text-slate-500 dark:text-slate-400 hover:text-[#2563EB] dark:hover:text-blue-400 transition-colors"
          >
            Home
          </Link>
          <span className="text-slate-300 dark:text-slate-600">/</span>
          <Link href="/ai-hub" className="text-[#2563EB] dark:text-blue-400 font-semibold">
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
                className={`px-3.5 py-1.5 rounded-full font-heading text-xs font-semibold transition-all whitespace-nowrap ${
                  active
                    ? "bg-[#2563EB] text-white shadow-xs shadow-blue-600/20"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-slate-800"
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
