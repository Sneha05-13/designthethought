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
      <header className="sticky top-0 z-40 w-full bg-[#F8F7F3] dark:bg-[#141412] border-b border-[#E7E3DB] dark:border-[#2C2B26] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 sm:h-[76px] items-center justify-between gap-6">

            {/* Pure Typographic Brand Wordmark */}
            <Link href="/" className="flex items-baseline gap-3 group shrink-0">
              <span className="font-heading text-xl sm:text-[22px] font-extrabold tracking-[-0.03em] text-[#252522] dark:text-[#F8F7F3] leading-none transition-colors group-hover:text-[#C87550] dark:group-hover:text-[#D88A66]">
                Design The Thought<span className="text-[#C87550]">.</span>
              </span>
              <span className="hidden lg:inline font-heading text-[11px] uppercase tracking-[0.12em] font-semibold text-[#85866A] dark:text-[#A1A285]">
                AI · Tech · Craft
              </span>
            </Link>

            {/* Primary Navigation: ONLY Home | AI Hub | Tech Articles | My Journey */}
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-8 lg:gap-10 text-[15px] lg:text-[16px] font-heading font-semibold text-[#77746D] dark:text-[#A6A39B]"
            >
              {siteConfig.navLinks.map((link) => {
                const active = isActive(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`py-2 relative inline-flex items-center transition-colors whitespace-nowrap group ${
                      active
                        ? "text-[#252522] dark:text-[#F8F7F3] font-bold"
                        : "hover:text-[#252522] dark:hover:text-[#F8F7F3]"
                    }`}
                  >
                    <span>{link.label}</span>
                    <span
                      className={`absolute bottom-0 left-0 right-0 h-[2px] transition-all duration-200 ${
                        active
                          ? "bg-[#C87550] opacity-100 scale-x-100"
                          : "bg-[#252522] dark:bg-[#F8F7F3] opacity-0 scale-x-0 group-hover:opacity-60 group-hover:scale-x-100"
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
                className="flex items-center gap-2.5 h-9 px-3.5 border border-[#E7E3DB] dark:border-[#2C2B26] bg-[#FFFFFF] dark:bg-[#1B1B18] text-[13px] font-heading font-semibold text-[#77746D] dark:text-[#A6A39B] hover:text-[#252522] dark:hover:text-[#F8F7F3] hover:border-[#252522] dark:hover:border-[#C87550] transition-colors cursor-pointer"
                aria-label="Search articles and guides"
              >
                <svg className="w-3.5 h-3.5 text-[#85866A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.85} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <span className="hidden lg:inline">Search</span>
                <kbd className="hidden lg:inline text-[10px] font-mono px-1.5 py-0.5 bg-[#F8F7F3] dark:bg-[#22211D] border border-[#E7E3DB] dark:border-[#2C2B26] text-[#252522] dark:text-[#A6A39B]">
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
                className="p-2 text-[#77746D] dark:text-[#A6A39B] hover:text-[#252522] dark:hover:text-[#F8F7F3]"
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
                className="p-2 text-[#252522] dark:text-[#F8F7F3]"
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
          <div className="md:hidden border-t border-[#E7E3DB] dark:border-[#2C2B26] bg-[#FFFFFF] dark:bg-[#1B1B18] px-4 py-4 divide-y divide-[#E7E3DB] dark:divide-[#2C2B26]">
            {siteConfig.navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center justify-between py-3.5 px-2 font-heading text-base font-semibold transition-colors ${
                    active
                      ? "text-[#C87550]"
                      : "text-[#252522] dark:text-[#F8F7F3] hover:text-[#C87550]"
                  }`}
                >
                  <span>{link.label}</span>
                  {active && (
                    <span className="text-[11px] font-heading uppercase tracking-[0.1em] text-[#C87550] font-bold">
                      Current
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
