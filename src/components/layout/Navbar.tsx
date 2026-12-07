"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Menu, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import ThemeToggle from "@/components/theme/ThemeToggle";
import SearchModal from "@/components/search/SearchModal";

function SocialIcon({ label }: { label: string }) {
  const lower = label.toLowerCase();
  if (lower.includes("twitter") || lower.startsWith("x")) {
    return (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }
  if (lower.includes("linkedin")) {
    return (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    );
  }
  return (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  );
}

interface NavbarProps {
  embedded?: boolean;
}

export default function Navbar({ embedded = false }: NavbarProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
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
    setIsMenuOpen(false);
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

  const handleSubscribeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = document.getElementById("newsletter-email");
    if (el) {
      e.preventDefault();
      document.getElementById("newsletter")?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => el.focus({ preventScroll: true }), 450);
    }
  };

  const innerHeader = (
    <header
      className={`relative z-40 w-full transition-colors ${
        embedded
          ? "pt-4 sm:pt-6 px-4 sm:px-7 lg:px-10"
          : "px-4 sm:px-7 lg:px-10 pt-4 pb-4"
      }`}
    >
      {/* ROW 1: Search & Subscribe | Brand Center | Theme & Menu */}
      <div className="flex items-center justify-between gap-3 pb-4">
        {/* Left Utility Pills */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            aria-label="Search articles and topics"
            className="w-10 h-10 rounded-full bg-[#FFFFFF] dark:bg-[#192030] border border-white/80 dark:border-[#2C354C] text-[#172033] dark:text-[#F5F6FA] hover:border-[#2B4EFF] hover:text-[#2B4EFF] shadow-[0_2px_10px_rgba(22,30,52,0.06)] flex items-center justify-center transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>

          <Link
            href="/#newsletter"
            onClick={handleSubscribeClick}
            className="hidden sm:inline-flex items-center h-10 px-5 rounded-full bg-[#FFFFFF] dark:bg-[#192030] border border-white/80 dark:border-[#2C354C] text-xs font-heading font-bold text-[#172033] dark:text-[#F5F6FA] hover:bg-[#172033] hover:text-white dark:hover:bg-[#2B4EFF] shadow-[0_2px_10px_rgba(22,30,52,0.06)] transition-colors"
          >
            Subscribe
          </Link>
        </div>

        {/* Center Brand Mark */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <span className="w-8 h-8 rounded-full bg-[#172033] dark:bg-[#F5F6FA] text-white dark:text-[#172033] font-heading font-extrabold text-[11px] flex items-center justify-center tracking-tight group-hover:bg-[#2B4EFF] dark:group-hover:bg-[#2B4EFF] dark:group-hover:text-white transition-colors">
            DT
          </span>
          <span className="font-heading text-base sm:text-lg font-extrabold tracking-[-0.02em] text-[#172033] dark:text-[#F5F6FA] whitespace-nowrap">
            Design The Thought
          </span>
        </Link>

        {/* Right Controls: Theme Toggle + Menu Drawer Trigger */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            className="inline-flex items-center gap-2 h-10 px-4 sm:px-5 rounded-full bg-[#FFFFFF] dark:bg-[#192030] border border-white/80 dark:border-[#2C354C] text-xs font-heading font-bold text-[#172033] dark:text-[#F5F6FA] hover:border-[#2B4EFF] hover:text-[#2B4EFF] shadow-[0_2px_10px_rgba(22,30,52,0.06)] transition-colors cursor-pointer"
          >
            <span>Menu</span>
            {isMenuOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Expandable Quick Navigation Drawer */}
      {isMenuOpen && (
        <div className="mb-4 rounded-2xl bg-[#FFFFFF]/95 dark:bg-[#151C2B]/95 backdrop-blur-md border border-[#B9C4D6] dark:border-[#2B354C] p-5 shadow-lg">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {siteConfig.navLinks.map((item, idx) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`group flex items-center justify-between px-4 py-3 rounded-xl border transition-colors ${
                    active
                      ? "bg-[#ECEFF5] dark:bg-[#1E2842] border-[#2B4EFF]"
                      : "bg-[#F4F6FA] dark:bg-[#1D2538] border-[#DFE4F0] dark:border-[#2D3852] hover:border-[#2B4EFF]"
                  }`}
                >
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#2B4EFF] dark:text-[#5D7BFF] block">
                      0{idx + 1}
                    </span>
                    <span className="font-heading text-sm font-bold text-[#172033] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF]">
                      {item.label}
                    </span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#5E677C] group-hover:text-[#2B4EFF]" />
                </Link>
              );
            })}
          </div>
          <div className="mt-4 pt-3 border-t border-[#DFE4F0] dark:border-[#2A3348] flex flex-wrap items-center justify-between gap-3 text-xs font-heading text-[#5E677C] dark:text-[#9BA6BE]">
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/learn" onClick={() => setIsMenuOpen(false)} className="hover:text-[#2B4EFF]">
                Study Library
              </Link>
              <Link href="/about" onClick={() => setIsMenuOpen(false)} className="hover:text-[#2B4EFF]">
                About
              </Link>
              <Link href="/contact" onClick={() => setIsMenuOpen(false)} className="hover:text-[#2B4EFF]">
                Contact
              </Link>
            </div>
            <button
              type="button"
              onClick={() => {
                setIsMenuOpen(false);
                setIsSearchOpen(true);
              }}
              className="font-semibold text-[#2B4EFF] hover:underline cursor-pointer"
            >
              Search Archive (⌘K)
            </button>
          </div>
        </div>
      )}

      {/* ROW 2: Slim Rounded Secondary Editorial Navigation Strip */}
      <div className="rounded-full border border-[#B8C2D4] dark:border-[#273046] bg-[#DCE2EC]/45 dark:bg-[#161D2C]/65 px-4 sm:px-5 py-2 flex items-center justify-between gap-4">
        {/* Date / Edition Stamp */}
        <div className="shrink-0 leading-tight">
          <span className="block font-heading text-[10px] font-bold text-[#172033] dark:text-[#F5F6FA]">
            Edition 04
          </span>
          <span className="block font-heading text-[10px] text-[#535E75] dark:text-[#9BA6BE]">
            Dec, 2026
          </span>
        </div>

        {/* Desktop 5 Section Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-7 text-[12px] font-heading font-semibold text-[#222C40] dark:text-[#D5DDF0]"
        >
          {siteConfig.navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap relative py-1 inline-flex items-center gap-1.5 transition-colors hover:text-[#2B4EFF] dark:hover:text-[#5D7BFF] ${
                  active ? "text-[#172033] dark:text-white font-bold" : ""
                }`}
              >
                {active && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2B4EFF]" aria-hidden="true" />
                )}
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Compact Scrollable Mobile/Tablet Navigation Strip */}
        <nav
          aria-label="Mobile navigation"
          className="flex lg:hidden items-center gap-4 overflow-x-auto no-scrollbar text-[11px] font-heading font-semibold text-[#222C40] dark:text-[#D5DDF0]"
        >
          {siteConfig.navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap hover:text-[#2B4EFF] ${
                  active ? "text-[#2B4EFF] dark:text-[#5D7BFF] font-bold" : ""
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Existing Social Links Only */}
        <div className="hidden sm:flex items-center gap-1.5 shrink-0">
          {siteConfig.socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              title={social.label}
              className="w-7 h-7 rounded-full border border-[#AEB9CD] dark:border-[#2E384F] bg-white/40 dark:bg-[#1B2233] text-[#172033] dark:text-[#E5EAF5] hover:bg-[#172033] hover:text-white dark:hover:bg-[#2B4EFF] hover:border-[#172033] dark:hover:border-[#2B4EFF] flex items-center justify-center transition-colors"
            >
              <SocialIcon label={social.label} />
            </a>
          ))}
        </div>
      </div>
    </header>
  );

  if (embedded) {
    return (
      <>
        {innerHeader}
        <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      </>
    );
  }

  return (
    <>
      <div className="w-full px-3 sm:px-6 lg:px-8 pt-3 sm:pt-5">
        <div className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[32px] border border-[#BDC7D8] dark:border-[#242C40] bg-[#D4DBE6] dark:bg-[#111622] shadow-[0_14px_40px_-20px_rgba(22,30,52,0.12)]">
          {innerHeader}
        </div>
      </div>
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
