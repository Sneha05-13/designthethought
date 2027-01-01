"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import ThemeToggle from "@/components/theme/ThemeToggle";
import SearchModal from "@/components/search/SearchModal";

export default function Navbar() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (label: string, href: string) => {
    if (href === "/") return pathname === "/";
    switch (label) {
      case "AI Hub":
        return (
          pathname.startsWith("/ai-hub") &&
          !pathname.startsWith("/ai-hub/experiences")
        );
      case "Build & Code":
        return (
          pathname.startsWith("/build-and-code") ||
          pathname.startsWith("/my-journey")
        );
      case "Tech Explained":
        return (
          pathname.startsWith("/tech-explained") ||
          pathname.startsWith("/tech-articles") ||
          pathname.startsWith("/category/ai-tech") ||
          pathname.startsWith("/category/startups-biz") ||
          pathname.startsWith("/articles")
        );
      case "Free Tools":
        return pathname.startsWith("/developer-tools");
      case "Design Studio":
        return (
          pathname.startsWith("/design-studio") ||
          pathname.startsWith("/category/design-growth") ||
          pathname.startsWith("/services")
        );
      default:
        return pathname.startsWith(href);
    }
  };

  useEffect(() => {
    const handleShortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-slate-950/95 backdrop-blur-xs border-b border-slate-200/80 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 lg:h-[74px] items-center justify-between gap-4">
            {/* Left: Design The Thought Wordmark */}
            <Link
              href="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-2.5 group shrink-0"
            >
              <span className="w-8 h-8 rounded-lg bg-[#2563EB] text-white font-heading font-extrabold text-xs flex items-center justify-center tracking-tight shadow-xs shadow-blue-600/20 transition-colors group-hover:bg-[#1D4ED8]">
                DT
              </span>
              <span className="font-heading text-base sm:text-[17px] font-bold tracking-[-0.02em] text-slate-900 dark:text-white leading-none transition-colors group-hover:text-[#2563EB] dark:group-hover:text-blue-400 whitespace-nowrap">
                Design The Thought
              </span>
            </Link>

            {/* Center: Home | AI Hub | Build & Code | Tech Explained | Free Tools | Design Studio */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-5 xl:gap-6 text-[13.5px] xl:text-[14px] font-heading font-medium text-slate-600 dark:text-slate-400"
            >
              {siteConfig.navLinks.map((link) => {
                const active = isActive(link.label, link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`py-2 relative inline-flex items-center transition-colors whitespace-nowrap ${
                      active
                        ? "text-[#2563EB] dark:text-blue-400 font-semibold"
                        : "hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Right: Search + Theme + Prominent Blue CTA Button ("Explore") */}
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-[#2563EB] dark:hover:text-blue-400 hover:border-blue-300 dark:hover:border-blue-700 transition-colors cursor-pointer"
                aria-label="Search articles and tools (Ctrl+K)"
                title="Search (⌘K / Ctrl+K)"
              >
                <Search className="w-4 h-4" />
              </button>

              <ThemeToggle />

              <Link
                href="/tech-articles"
                className="inline-flex items-center justify-center h-9 px-4 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-heading text-[13px] font-semibold shadow-xs shadow-blue-600/20 transition-colors whitespace-nowrap"
              >
                Explore
              </Link>
            </div>

            {/* Mobile & Tablet Controls */}
            <div className="flex lg:hidden items-center gap-1.5">
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                className="p-2 rounded-full text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>

              <ThemeToggle />

              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-full text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label="Toggle navigation menu"
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Flat Mobile / Tablet Navigation Drawer */}
        {isMobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-4 space-y-1"
          >
            {siteConfig.navLinks.map((link) => {
              const active = isActive(link.label, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl font-heading text-base font-semibold transition-colors ${
                    active
                      ? "bg-blue-50 dark:bg-blue-950/60 text-[#2563EB] dark:text-blue-300"
                      : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  <span>{link.label}</span>
                  {active && <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />}
                </Link>
              );
            })}
            <div className="pt-3 mt-2 border-t border-slate-200 dark:border-slate-800">
              <Link
                href="/tech-articles"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center w-full py-2.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-heading text-sm font-semibold shadow-sm shadow-blue-600/20 transition-colors"
              >
                Explore
              </Link>
            </div>
          </nav>
        )}
      </header>

      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
