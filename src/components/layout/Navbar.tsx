"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/siteConfig";
import ThemeToggle from "@/components/theme/ThemeToggle";
import SearchModal from "@/components/search/SearchModal";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/tech-articles") {
      return (
        pathname.startsWith("/tech-articles") ||
        pathname.startsWith("/learn") ||
        pathname.startsWith("/articles")
      );
    }
    return pathname.startsWith(href);
  };

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleShortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#F8F7F3] dark:bg-[#141412] border-b border-[#E7E3DB] dark:border-[#2B2924] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 sm:h-[74px] items-center justify-between gap-6">

            {/* Editorial Brand Wordmark */}
            <Link href="/" className="flex items-center gap-3 group shrink-0">
              <span className="w-8 h-8 rounded-[4px] bg-[#252522] dark:bg-[#F2EFE9] text-[#F8F7F3] dark:text-[#141412] font-heading font-bold text-xs flex items-center justify-center tracking-tight transition-colors group-hover:bg-[#C87550] dark:group-hover:bg-[#C87550] dark:group-hover:text-white">
                DT
              </span>
              <span className="flex flex-col">
                <span className="font-heading text-lg sm:text-[20px] font-bold tracking-tight text-[#252522] dark:text-[#F2EFE9] leading-none transition-colors group-hover:text-[#C87550] dark:group-hover:text-[#D88A66]">
                  Design The Thought
                </span>
                <span className="hidden lg:block font-heading text-[10px] uppercase tracking-[0.12em] font-semibold text-[#77746D] dark:text-[#A6A299] mt-0.5 leading-none">
                  Publication &amp; AI Atlas
                </span>
              </span>
            </Link>

            {/* Primary Navigation: ONLY Home | AI Hub | Tech Articles | My Journey */}
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-7 lg:gap-9 text-[15px] lg:text-[16px] font-heading font-semibold text-[#5E5B54] dark:text-[#B5B1A8]"
            >
              {siteConfig.navLinks.map((link) => {
                const active = isActive(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`py-2 relative transition-colors whitespace-nowrap group ${
                      active
                        ? "text-[#252522] dark:text-[#F2EFE9]"
                        : "hover:text-[#252522] dark:hover:text-[#F2EFE9]"
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute bottom-0 left-0 right-0 h-[2px] transition-all duration-200 ${
                        active
                          ? "bg-[#C87550] opacity-100 scale-x-100"
                          : "bg-[#C87550] opacity-0 scale-x-75 group-hover:opacity-60 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Utilities: Search & Theme */}
            <div className="hidden md:flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                className="flex items-center gap-2.5 h-9 px-3.5 rounded-[4px] border border-[#E7E3DB] dark:border-[#2B2924] bg-[#FFFFFF] dark:bg-[#1B1A17] text-[13px] font-heading font-semibold text-[#4A4842] dark:text-[#C5C1B8] hover:text-[#252522] dark:hover:text-[#F2EFE9] hover:border-[#C87550] transition-colors cursor-pointer"
                aria-label="Search articles and guides"
              >
                <svg className="w-3.5 h-3.5 text-[#77746D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.85} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <span className="hidden lg:inline">Search</span>
                <kbd className="hidden lg:inline text-[10px] font-mono px-1.5 py-0.5 rounded-[2px] bg-[#EEEAE2] dark:bg-[#24221E] text-[#5E5B54] dark:text-[#A6A299]">
                  ⌘K
                </kbd>
              </button>

              <ThemeToggle />
            </div>

            {/* Mobile Controls */}
            <div className="flex md:hidden items-center gap-1.5">
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                className="p-2 rounded-[4px] text-[#77746D] dark:text-[#A6A299] hover:text-[#252522] dark:hover:text-[#F2EFE9]"
                aria-label="Search"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              <ThemeToggle />

              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-[4px] text-[#252522] dark:text-[#F2EFE9]"
                aria-label="Toggle navigation menu"
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-[#E7E3DB] dark:border-[#2B2924] bg-[#FFFFFF] dark:bg-[#1B1A17] px-4 py-5 space-y-1.5">
            {siteConfig.navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 rounded-[4px] font-heading text-base font-semibold transition-colors ${
                    active
                      ? "bg-[#EEEAE2] dark:bg-[#24221E] text-[#252522] dark:text-[#F2EFE9] border-l-2 border-[#C87550]"
                      : "text-[#5E5B54] dark:text-[#B5B1A8] hover:text-[#252522] dark:hover:text-[#F2EFE9] hover:bg-[#F8F7F3] dark:hover:bg-[#141412]"
                  }`}
                >
                  <span>{link.label}</span>
                  {active && (
                    <span className="text-[11px] font-heading uppercase tracking-[0.08em] text-[#C87550] font-semibold">
                      Active
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        )}
      </header>

      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
