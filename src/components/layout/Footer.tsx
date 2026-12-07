import React from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";

export default function Footer() {
  return (
    <div className="w-full px-3 sm:px-6 lg:px-8 pt-2 pb-6 sm:pb-8 mt-auto">
      <footer className="w-full max-w-[1600px] mx-auto rounded-[28px] sm:rounded-[34px] border border-[#BCC6D8] dark:border-[#242C40] bg-[#CFD7E4] dark:bg-[#111622] text-[#3F4A61] dark:text-[#A9B3C9] px-6 sm:px-10 lg:px-12 pt-12 pb-8 shadow-[0_14px_40px_-22px_rgba(22,30,52,0.14)] transition-colors">
        {/* Top Branding & Publication Identity */}
        <div className="pb-9 mb-9 border-b border-[#B7C1D4] dark:border-[#262F44] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] font-semibold text-[#2B4EFF] dark:text-[#5D7BFF] block mb-2">
              Creative Technology × Digital Publication
            </span>
            <Link
              href="/"
              className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-[-0.03em] text-[#172033] dark:text-[#F5F6FA] hover:text-[#2B4EFF] dark:hover:text-[#5D7BFF] transition-colors leading-none inline-block"
            >
              Design The Thought<span className="text-[#2B4EFF]">.</span>
            </Link>
          </div>
          <p className="font-heading text-sm sm:text-base font-medium text-[#3F4A61] dark:text-[#A9B3C9] max-w-md leading-relaxed">
            {siteConfig.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#B7C1D4] dark:border-[#262F44]">
          {/* Short Platform Summary & Existing Social Media Links */}
          <div className="md:col-span-4 flex flex-col gap-5">
            <div className="inline-flex items-center gap-2.5 text-[#172033] dark:text-[#F5F6FA] w-fit">
              <span className="w-8 h-8 rounded-full bg-[#172033] dark:bg-[#2B4EFF] text-white font-heading font-extrabold text-xs flex items-center justify-center tracking-tight">
                DT
              </span>
              <span className="font-heading text-sm font-bold">{siteConfig.tagline}</span>
            </div>

            <p className="text-sm text-[#434E66] dark:text-[#A9B3C9] leading-[1.7]">
              An independent publication covering artificial intelligence, technical reporting,
              startup strategy, personal build notes, and everyday science discoveries.
            </p>

            {/* Social Links (From siteConfig) */}
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-[#B2BDD0] dark:border-[#2C364F] bg-white/55 dark:bg-[#192133] hover:border-[#2B4EFF] hover:bg-[#2B4EFF] hover:text-white flex items-center justify-center text-[#172033] dark:text-[#F5F6FA] transition-colors"
                aria-label="X / Twitter"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-[#B2BDD0] dark:border-[#2C364F] bg-white/55 dark:bg-[#192133] hover:border-[#2B4EFF] hover:bg-[#2B4EFF] hover:text-white flex items-center justify-center text-[#172033] dark:text-[#F5F6FA] transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-[#B2BDD0] dark:border-[#2C364F] bg-white/55 dark:bg-[#192133] hover:border-[#2B4EFF] hover:bg-[#2B4EFF] hover:text-white flex items-center justify-center text-[#172033] dark:text-[#F5F6FA] transition-colors"
                aria-label="GitHub"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Main 5 Navigation Links */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.12em] font-semibold text-[#172033] dark:text-[#F5F6FA]">
              Navigation
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm font-heading font-semibold text-[#232D42] dark:text-[#D5DDF0]">
              {siteConfig.navLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-[#2B4EFF] dark:hover:text-[#5D7BFF] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Editorial Sections & Library */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.12em] font-semibold text-[#172033] dark:text-[#F5F6FA]">
              Topics &amp; Resources
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm font-medium text-[#3F4A61] dark:text-[#A9B3C9]">
              <li>
                <Link
                  href="/tech-articles?category=ai-tech#articles"
                  className="hover:text-[#2B4EFF] dark:hover:text-[#5D7BFF] transition-colors"
                >
                  AI &amp; Tech
                </Link>
              </li>
              <li>
                <Link
                  href="/tech-articles?category=startups-biz#articles"
                  className="hover:text-[#2B4EFF] dark:hover:text-[#5D7BFF] transition-colors"
                >
                  Startups &amp; Biz
                </Link>
              </li>
              <li>
                <Link
                  href="/tech-articles?category=design-growth#articles"
                  className="hover:text-[#2B4EFF] dark:hover:text-[#5D7BFF] transition-colors"
                >
                  Design &amp; Growth
                </Link>
              </li>
              <li>
                <Link
                  href="/ai-hub/tools"
                  className="hover:text-[#2B4EFF] dark:hover:text-[#5D7BFF] transition-colors"
                >
                  AI Tools Directory
                </Link>
              </li>
              <li>
                <Link
                  href="/learn"
                  className="hover:text-[#2B4EFF] dark:hover:text-[#5D7BFF] transition-colors"
                >
                  Study Library
                </Link>
              </li>
            </ul>
          </div>

          {/* Existing Legal & Info Pages */}
          <div className="md:col-span-2 flex flex-col gap-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.12em] font-semibold text-[#172033] dark:text-[#F5F6FA]">
              Information
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm font-medium text-[#3F4A61] dark:text-[#A9B3C9]">
              {siteConfig.legalLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-[#2B4EFF] dark:hover:text-[#5D7BFF] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/disclosure"
                  className="hover:text-[#2B4EFF] dark:hover:text-[#5D7BFF] transition-colors"
                >
                  Disclosure
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Technical Index */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#535E75] dark:text-[#7E8496]">
          <p>&copy; {new Date().getFullYear()} Design The Thought. All rights reserved.</p>
          <div className="flex items-center gap-4 font-mono">
            <Link href="/sitemap.xml" className="hover:text-[#172033] dark:hover:text-[#F5F6FA] transition-colors">
              Sitemap
            </Link>
            <span>·</span>
            <Link href="/robots.txt" className="hover:text-[#172033] dark:hover:text-[#F5F6FA] transition-colors">
              Robots
            </Link>
            <span>·</span>
            <span className="text-[#2B4EFF] dark:text-[#5D7BFF] font-semibold">designthethought.com</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
