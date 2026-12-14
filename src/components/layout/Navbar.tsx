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
      <header className="sticky top-0 z-40 w-full bg-[#FFFFFF]/95 dark:bg-[#15212C]/95 backdrop-blur-xs border-b border-[#DCE8F1] dark:border-[#24384A] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 lg:h-[74px] items-center justify-between gap-4">
            {/* Brand Wordmark */}
            <Link href="/" className="flex items-center gap-3 group shrink-0">
              <span className="w-8 h-8 rounded-[6px] bg-[#283D50] dark:bg-[#EAF2F8] text-[#F4F9FD] dark:text-[#0F1821] font-heading font-extrabold text-xs flex items-center justify-center tracking-tight transition-colors group-hover:bg-[#527D9D] dark:group-hover:bg-[#7DAAC9]">
                DT
              </span>
              <span className="font-heading text-lg sm:text-[19px] font-bold tracking-[-0.02em] text-[#283D50] dark:text-[#EAF2F8] leading-none transition-colors group-hover:text-[#527D9D] dark:group-hover:text-[#7DAAC9] whitespace-nowrap">
                Design The Thought
              </span>
            </Link>

            {/* Primary Navigation: Home | AI Hub | Tech Articles | My Journey */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-8 text-[15px] font-heading font-semibold text-[#687A89] dark:text-[#9BB0C2]"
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
                        ? "text-[#283D50] dark:text-[#EAF2F8] font-bold"
                        : "hover:text-[#283D50] dark:hover:text-[#EAF2F8]"
                    }`}
                  >
                    <span>{link.label}</span>
                    <span
                      className={`absolute bottom-0 left-0 right-0 h-[2px] transition-all duration-200 ${
                        active
                          ? "bg-[#527D9D] opacity-100 scale-x-100"
                          : "bg-[#A9CCE5] opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Controls */}
            <div className="hidden lg:flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                className="flex items-center gap-2 h-9 px-3.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] text-[13px] font-heading font-semibold text-[#687A89] dark:text-[#9BB0C2] hover:text-[#283D50] dark:hover:text-[#EAF2F8] hover:border-[#A9CCE5] transition-colors cursor-pointer"
                aria-label="Search articles and guides"
              >
                <Search className="w-3.5 h-3.5 text-[#527D9D] dark:text-[#7DAAC9]" />
                <span>Search</span>
                <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#E5F1FA] dark:bg-[#172837] text-[#527D9D] dark:text-[#9BB0C2]">
                  ⌘K
                </kbd>
              </button>

              <ThemeToggle />
            </div>

            {/* Mobile & Tablet Controls */}
            <div className="flex lg:hidden items-center gap-1.5">
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                className="p-2 rounded-[6px] text-[#687A89] dark:text-[#9BB0C2] hover:text-[#283D50] dark:hover:text-[#EAF2F8] hover:bg-[#EAF3FA] dark:hover:bg-[#13222F] transition-colors cursor-pointer"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>

              <ThemeToggle />

              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-[6px] text-[#283D50] dark:text-[#EAF2F8] hover:bg-[#EAF3FA] dark:hover:bg-[#13222F] transition-colors cursor-pointer"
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
          <div className="lg:hidden border-t border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] px-4 py-4 space-y-1">
            {siteConfig.navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 rounded-[6px] font-heading text-base font-semibold transition-colors ${
                    active
                      ? "bg-[#D3E8F7] dark:bg-[#1E3346] text-[#283D50] dark:text-[#EAF2F8]"
                      : "text-[#687A89] dark:text-[#9BB0C2] hover:bg-[#EAF3FA] dark:hover:bg-[#13222F] hover:text-[#283D50] dark:hover:text-[#EAF2F8]"
                  }`}
                >
                  <span>{link.label}</span>
                  {active && <span className="w-1.5 h-1.5 rounded-full bg-[#527D9D]" />}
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
