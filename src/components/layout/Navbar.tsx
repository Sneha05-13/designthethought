"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/siteConfig";
import ThemeToggle from "@/components/theme/ThemeToggle";
import SearchModal from "@/components/search/SearchModal";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isExploreOpen, setIsExploreOpen] = useState(false);
  const [isMobileExploreOpen, setIsMobileExploreOpen] = useState(true);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  const isCategoryActive =
    pathname.startsWith("/ai-tech") ||
    pathname.startsWith("/startups-biz") ||
    pathname.startsWith("/design-growth");

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  // Close dropdown on click outside or Esc key
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsExploreOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsExploreOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Close menus on route change
  useEffect(() => {
    setIsExploreOpen(false);
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const exploreItem = siteConfig.navLinks.find((l) => l.label === "Explore");
  const regularLinks = siteConfig.navLinks.filter((l) => l.label !== "Explore");

  return (
    <>
      {/* Top Editorial Utility Strip (Desktop) */}
      <div className="hidden lg:block border-b border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-50/80 dark:bg-[#080A0F] text-[11px] text-neutral-500 dark:text-neutral-400 font-medium py-1.5 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-mono uppercase tracking-widest text-neutral-600 dark:text-neutral-300 font-semibold">
              Volume 2026
            </span>
            <span className="text-neutral-300 dark:text-neutral-700">•</span>
            <span>Independent Technology, Venture &amp; Design Publication</span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/ai-hub"
              className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors flex items-center gap-1 font-semibold text-neutral-700 dark:text-neutral-300"
            >
              <span>Explore AI Hub Directory</span>
              <span className="text-xs">&rarr;</span>
            </Link>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-[#0B0D13]/95 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-17 items-center justify-between">

            {/* Brand Logo - Editorial Masthead */}
            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="flex items-center gap-3 group"
              >
                <div className="w-7 h-7 rounded-xs bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 font-black text-xs flex items-center justify-center tracking-tighter transition-transform group-hover:scale-105">
                  DT
                </div>
                <div className="flex flex-col">
                  <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-neutral-950 dark:text-neutral-50 leading-none">
                    Design The Thought
                  </span>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-neutral-600 dark:text-neutral-300 font-semibold mt-1">
                    Editorial Magazine
                  </span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-[13px] uppercase tracking-wider font-semibold text-neutral-600 dark:text-neutral-300">
              {/* Home */}
              <Link
                href="/"
                className={`transition-colors py-1 relative ${
                  pathname === "/"
                    ? "text-neutral-950 dark:text-white font-bold"
                    : "hover:text-neutral-950 dark:hover:text-white"
                }`}
              >
                Home
                {pathname === "/" && (
                  <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-neutral-900 dark:bg-neutral-100" />
                )}
              </Link>

              {/* Explore Dropdown */}
              {exploreItem && (
                <div
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setIsExploreOpen(true)}
                  onMouseLeave={() => setIsExploreOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setIsExploreOpen(!isExploreOpen)}
                    aria-expanded={isExploreOpen}
                    aria-haspopup="true"
                    className={`flex items-center gap-1.5 transition-colors py-1 relative cursor-pointer ${
                      isCategoryActive
                        ? "text-neutral-950 dark:text-white font-bold"
                        : "hover:text-neutral-950 dark:hover:text-white"
                    }`}
                  >
                    <span>Explore</span>
                    <svg
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${isExploreOpen ? "rotate-180" : ""}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                    {isCategoryActive && (
                      <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-neutral-900 dark:bg-neutral-100" />
                    )}
                  </button>

                  {/* Dropdown Menu */}
                  {isExploreOpen && (
                    <div className="absolute top-full left-0 mt-2 w-72 bg-white dark:bg-[#0E111A] border border-neutral-200 dark:border-neutral-800 shadow-xl py-2 z-50">
                      <div className="px-4 py-2 border-b border-neutral-100 dark:border-neutral-800/80">
                        <span className="text-[10px] font-mono uppercase tracking-[0.2em] font-bold text-neutral-400 dark:text-neutral-500">
                          Editorial Desks
                        </span>
                      </div>
                      {exploreItem.children?.map((subLink) => {
                        const active = pathname.startsWith(subLink.href);
                        return (
                          <Link
                            key={subLink.href}
                            href={subLink.href}
                            onClick={() => setIsExploreOpen(false)}
                            className={`block px-4 py-3 transition-colors ${
                              active
                                ? "bg-neutral-100 dark:bg-neutral-800/80 text-neutral-950 dark:text-white"
                                : "hover:bg-neutral-50 dark:hover:bg-neutral-900/60 text-neutral-800 dark:text-neutral-200"
                            }`}
                          >
                            <div className="text-xs font-bold uppercase tracking-wider text-neutral-900 dark:text-white mb-0.5">
                              {subLink.label}
                            </div>
                            {subLink.description && (
                              <p className="text-[11px] normal-case tracking-normal text-neutral-500 dark:text-neutral-400 line-clamp-1">
                                {subLink.description}
                              </p>
                            )}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* Navigation Links: AI Hub, Store, About */}
              {regularLinks
                .filter((l) => l.href !== "/")
                .map((link) => {
                  const active = isActive(link.href);
                  const isStore = link.href === "/store";
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`transition-colors py-1 relative flex items-center gap-1.5 ${
                        active
                          ? "text-neutral-950 dark:text-white font-bold"
                          : isStore
                            ? "text-neutral-900 dark:text-neutral-100 font-semibold hover:text-neutral-950 dark:hover:text-white"
                            : "hover:text-neutral-950 dark:hover:text-white"
                      }`}
                    >
                      <span>{link.label}</span>
                      {isStore && (
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-600 dark:bg-amber-400 shrink-0" title="Digital Products Store" />
                      )}
                      {active && (
                        <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-neutral-900 dark:bg-neutral-100" />
                      )}
                    </Link>
                  );
                })}
            </nav>

            {/* Right Desktop Utilities: Search & Theme Toggle */}
            <div className="hidden md:flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-sm border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/60 text-xs font-medium text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:border-neutral-300 dark:hover:border-neutral-700 transition-colors cursor-pointer"
                aria-label="Search articles"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <span className="hidden lg:inline text-neutral-600 dark:text-neutral-400">Search articles...</span>
                <kbd className="hidden lg:inline text-[10px] font-mono px-1.5 py-0.5 rounded-xs bg-neutral-200/70 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300">⌘K</kbd>
              </button>

              <div className="h-4 w-px bg-neutral-200 dark:border-neutral-800" />

              <ThemeToggle />
            </div>

            {/* Mobile Controls */}
            <div className="flex md:hidden items-center gap-2">
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                className="p-2 rounded-sm text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white"
                aria-label="Search articles"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              <ThemeToggle />

              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-sm text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white focus:outline-hidden"
                aria-label="Toggle navigation menu"
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0B0D13] px-4 pt-4 pb-6 space-y-2">
            <p className="text-[10px] uppercase font-mono tracking-widest text-neutral-400 dark:text-neutral-500 font-bold px-3 pb-1">
              Publication Navigation
            </p>

            {/* Home */}
            <Link
              href="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block px-3 py-2.5 rounded-sm text-sm font-semibold tracking-wide ${
                pathname === "/"
                  ? "bg-neutral-100 dark:bg-neutral-900 text-neutral-950 dark:text-white font-bold"
                  : "text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-900/60"
              }`}
            >
              Home
            </Link>

            {/* Explore Group */}
            <div className="py-1">
              <button
                type="button"
                onClick={() => setIsMobileExploreOpen(!isMobileExploreOpen)}
                className="w-full flex items-center justify-between px-3 py-2 text-xs font-mono uppercase tracking-widest font-bold text-neutral-500 dark:text-neutral-400"
              >
                <span>Explore Desks</span>
                <svg
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${isMobileExploreOpen ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isMobileExploreOpen && (
                <div className="pl-3 pr-1 py-1 space-y-1">
                  {exploreItem?.children?.map((subLink) => (
                    <Link
                      key={subLink.href}
                      href={subLink.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`block px-3 py-2 rounded-sm text-sm font-medium ${
                        pathname.startsWith(subLink.href)
                          ? "bg-neutral-100 dark:bg-neutral-900 text-neutral-950 dark:text-white font-bold"
                          : "text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-900/40"
                      }`}
                    >
                      {subLink.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* AI Hub */}
            <Link
              href="/ai-hub"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block px-3 py-2.5 rounded-sm text-sm font-semibold tracking-wide ${
                pathname.startsWith("/ai-hub")
                  ? "bg-neutral-100 dark:bg-neutral-900 text-neutral-950 dark:text-white font-bold"
                  : "text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-900/60"
              }`}
            >
              AI Hub
            </Link>

            {/* Store */}
            <Link
              href="/store"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center justify-between px-3 py-2.5 rounded-sm text-sm font-semibold tracking-wide ${
                pathname.startsWith("/store")
                  ? "bg-neutral-100 dark:bg-neutral-900 text-neutral-950 dark:text-white font-bold"
                  : "text-neutral-900 dark:text-neutral-100 hover:bg-neutral-50 dark:hover:bg-neutral-900/60"
              }`}
            >
              <span>Store</span>
              <span className="w-1.5 h-1.5 rounded-full bg-amber-600 dark:bg-amber-400 shrink-0" />
            </Link>

            {/* About */}
            <Link
              href="/about"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block px-3 py-2.5 rounded-sm text-sm font-semibold tracking-wide ${
                pathname === "/about"
                  ? "bg-neutral-100 dark:bg-neutral-900 text-neutral-950 dark:text-white font-bold"
                  : "text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-900/60"
              }`}
            >
              About
            </Link>

            <div className="pt-3 border-t border-neutral-200 dark:border-neutral-800">
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsSearchOpen(true);
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-sm bg-neutral-100 dark:bg-neutral-900 text-xs font-semibold text-neutral-800 dark:text-neutral-200"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                Search all articles...
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Global Search Modal */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
