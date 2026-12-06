import React from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";

export default function Footer() {
  return (
    <footer className="bg-[#FFFFFF] dark:bg-[#141412] border-t-2 border-t-[#252522] dark:border-t-[#2C2B26] text-[#77746D] dark:text-[#A6A39B] pt-14 pb-10 mt-auto transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Typographic Masthead Band */}
        <div className="pb-10 mb-10 border-b border-[#E7E3DB] dark:border-[#2C2B26] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="font-heading text-xs uppercase tracking-[0.12em] font-bold text-[#85866A] block mb-2">
              Independent Digital Publication
            </span>
            <Link
              href="/"
              className="font-heading text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#252522] dark:text-[#F8F7F3] hover:text-[#C87550] transition-colors leading-none inline-block"
            >
              Design The Thought<span className="text-[#C87550]">.</span>
            </Link>
          </div>
          <p className="font-heading text-sm font-semibold text-[#252522] dark:text-[#F8F7F3] max-w-md leading-relaxed">
            Stay curious. Clear writing on artificial intelligence, software engineering, and calm digital craft.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#E7E3DB] dark:border-[#2C2B26]">

          {/* Publication Description & Social Links */}
          <div className="md:col-span-5 flex flex-col gap-5 max-w-md">
            <p className="text-sm text-[#77746D] dark:text-[#A6A39B] leading-[1.7]">
              An independent publication dedicated to plain-English AI knowledge, thoughtful technology reporting, startup analysis, and honest build-in-public notes.
            </p>

            <div className="flex flex-wrap items-center gap-5 font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#252522] dark:text-[#F8F7F3]">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#C87550] underline underline-offset-4 decoration-[#E7E3DB] hover:decoration-[#C87550] transition-colors"
              >
                X / Twitter
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#C87550] underline underline-offset-4 decoration-[#E7E3DB] hover:decoration-[#C87550] transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#C87550] underline underline-offset-4 decoration-[#E7E3DB] hover:decoration-[#C87550] transition-colors"
              >
                GitHub
              </a>
            </div>
          </div>

          {/* 4 Main Sections */}
          <div className="md:col-span-2 flex flex-col gap-3">
            <h3 className="font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#252522] dark:text-[#F8F7F3]">
              Sections
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm font-heading font-semibold text-[#77746D] dark:text-[#A6A39B]">
              {siteConfig.navLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-[#C87550] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Topic Desks */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <h3 className="font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#252522] dark:text-[#F8F7F3]">
              Editorial Desks
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm font-medium text-[#77746D] dark:text-[#A6A39B]">
              <li>
                <Link href="/tech-articles?category=ai-tech#articles" className="hover:text-[#C87550] transition-colors">
                  AI &amp; Tech
                </Link>
              </li>
              <li>
                <Link href="/tech-articles?category=startups-biz#articles" className="hover:text-[#C87550] transition-colors">
                  Startups &amp; Biz
                </Link>
              </li>
              <li>
                <Link href="/tech-articles?category=design-growth#articles" className="hover:text-[#C87550] transition-colors">
                  Design &amp; Growth
                </Link>
              </li>
              <li>
                <Link href="/ai-hub/tools" className="hover:text-[#C87550] transition-colors">
                  AI Tools Directory
                </Link>
              </li>
              <li>
                <Link href="/learn" className="hover:text-[#C87550] transition-colors">
                  Open Study Library
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & About */}
          <div className="md:col-span-2 flex flex-col gap-3">
            <h3 className="font-heading text-xs uppercase tracking-[0.1em] font-bold text-[#252522] dark:text-[#F8F7F3]">
              Information
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm font-medium text-[#77746D] dark:text-[#A6A39B]">
              {siteConfig.legalLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-[#C87550] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Minimal Copyright Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#77746D] dark:text-[#A6A39B]">
          <p>&copy; {new Date().getFullYear()} Design The Thought. All rights reserved.</p>
          <div className="flex items-center gap-4 font-heading font-semibold">
            <Link href="/sitemap.xml" className="hover:text-[#252522] dark:hover:text-[#F8F7F3] transition-colors">
              Sitemap
            </Link>
            <span>·</span>
            <Link href="/robots.txt" className="hover:text-[#252522] dark:hover:text-[#F8F7F3] transition-colors">
              Robots
            </Link>
            <span>·</span>
            <span className="text-[#C87550]">designthethought.com</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
