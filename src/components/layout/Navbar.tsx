"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Menu, X, ArrowRight } from "lucide-react";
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
      case "Tools":
        return pathname.startsWith("/developer-tools");
      case "Learn":
        return (
          pathname.startsWith("/build-and-code") ||
          pathname.startsWith("/tech-explained") ||
          pathname.startsWith("/tech-articles") ||
          pathname.startsWith("/articles")
        );
      case "Products":
        return pathname.startsWith("/services") || pathname.startsWith("/design-studio");
      case "About":
        return (
          pathname.startsWith("/about") ||
          pathname.startsWith("/my-journey") ||
          pathname.startsWith("/contact")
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
          <div className="flex h-16 lg:h-[70px] items-center justify-between gap-4">
            {/* Left: Design The Thought Logo / Wordmark */}
            <Link
              href="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-2.5 group shrink-0"
            >
              <span className="w-8 h-8 rounded-lg bg-[#3478D4] text-white font-heading font-extrabold text-xs flex items-center justify-center tracking-tight shadow-xs shadow-[#3478D4]/25 transition-colors group-hover:bg-[#2563B0]">
                DT
              </span>
              <span className="font-heading text-base sm:text-[17px] font-bold tracking-[-0.02em] text-[#172033] dark:text-white leading-none transition-colors group-hover:text-[#2563B0] dark:group-hover:text-blue-400 whitespace-nowrap">
                Design The Thought
              </span>
            </Link>

            {/* Center: Flat Navigation (Home, Tools, Learn, Products, About) */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-7 text-[14px] font-heading font-medium text-[#64748B] dark:text-slate-400"
            >
              {siteConfig.navLinks.map((link) => {
                const active = isActive(link.label, link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`py-1.5 relative inline-flex items-center transition-colors whitespace-nowrap ${
                      active
                        ? "text-[#2563B0] dark:text-blue-400 font-semibold"
                        : "hover:text-[#172033] dark:hover:text-white"
                    }`}
                  >
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Right: Search + Theme + Prominent "Explore Tools" CTA */}
            <div className="hidden lg:flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-[#64748B] dark:text-slate-300 hover:text-[#2563B0] dark:hover:text-blue-400 hover:border-[#3478D4]/40 dark:hover:border-blue-700 transition-colors cursor-pointer"
                aria-label="Search articles and tools (Ctrl+K)"
                title="Search (⌘K / Ctrl+K)"
              >
                <Search className="w-4 h-4" />
              </button>

              <ThemeToggle />

              <Link
                href="/developer-tools"
                className="inline-flex items-center justify-center gap-1.5 h-9 px-4 rounded-full bg-[#3478D4] hover:bg-[#2563B0] text-white font-heading text-[13px] font-semibold shadow-xs shadow-[#3478D4]/25 transition-colors whitespace-nowrap"
              >
                <span>Explore Tools</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            {/* Mobile & Tablet Controls */}
            <div className="flex lg:hidden items-center gap-1.5">
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                className="p-2 rounded-full text-[#64748B] dark:text-slate-300 hover:text-[#172033] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>

              <ThemeToggle />

              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-full text-[#172033] dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label="Toggle navigation menu"
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile / Tablet Navigation Drawer */}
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
                      ? "bg-[#E8F2FF] dark:bg-blue-950/60 text-[#2563B0] dark:text-blue-300"
                      : "text-[#64748B] dark:text-slate-300 hover:bg-[#F8FAFC] dark:hover:bg-slate-900 hover:text-[#172033] dark:hover:text-white"
                  }`}
                >
                  <span>{link.label}</span>
                  {active && <span className="w-1.5 h-1.5 rounded-full bg-[#3478D4]" />}
                </Link>
              );
            })}
            <div className="pt-3 mt-2 border-t border-slate-200 dark:border-slate-800">
              <Link
                href="/developer-tools"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-full bg-[#3478D4] hover:bg-[#2563B0] text-white font-heading text-sm font-semibold shadow-sm shadow-[#3478D4]/20 transition-colors"
              >
                <span>Explore Tools</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </nav>
        )}
      </header>

      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
