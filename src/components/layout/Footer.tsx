import React from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";

export default function Footer() {
  return (
    <footer className="w-full bg-slate-50/90 dark:bg-slate-950 border-t border-slate-200/80 dark:border-slate-800/80 text-slate-600 dark:text-slate-400 pt-14 pb-10 mt-auto transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Branding & Editorial Identity */}
        <div className="pb-9 mb-9 border-b border-slate-200/80 dark:border-slate-800 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-800/70 text-[11px] font-semibold text-[#2563EB] dark:text-blue-300 mb-3">
              Independent Technology &amp; Digital Resource Platform
            </span>
            <Link
              href="/"
              className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white hover:text-[#2563EB] dark:hover:text-blue-400 transition-colors block w-fit"
            >
              Design The Thought
            </Link>
          </div>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-md leading-relaxed">
            {siteConfig.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-slate-200/80 dark:border-slate-800">
          {/* Publication Summary & Social Links */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <div className="inline-flex items-center gap-2.5 text-slate-900 dark:text-white w-fit">
              <span className="w-8 h-8 rounded-lg bg-[#2563EB] text-white font-heading font-extrabold text-xs flex items-center justify-center shadow-xs shadow-blue-600/20">
                DT
              </span>
              <span className="font-heading text-sm font-bold">{siteConfig.tagline}</span>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-400 leading-[1.7]">
              {siteConfig.subTagline} Practical guides, clear tech explainers, free browser
              developer tools, design workflows, and real builder logs.
            </p>

            {/* Verified Publication Profile */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={siteConfig.mediumUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-300 dark:hover:border-blue-700 hover:text-[#2563EB] dark:hover:text-blue-400 text-xs font-heading font-semibold text-slate-900 dark:text-white transition-colors shadow-2xs"
                aria-label="Follow Design The Thought on Medium"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
                </svg>
                <span>Medium · @learnwithme24</span>
              </a>
            </div>
          </div>

          {/* Main Navigation */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <h3 className="font-heading text-xs uppercase tracking-wider font-bold text-slate-900 dark:text-white">
              Platform
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm font-medium text-slate-700 dark:text-slate-300">
              {siteConfig.navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-[#2563EB] dark:hover:text-blue-400 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Topics & Resources */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <h3 className="font-heading text-xs uppercase tracking-wider font-bold text-slate-900 dark:text-white">
              Explore More
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm font-medium">
              <li>
                <Link
                  href="/tech-articles"
                  className="hover:text-[#2563EB] dark:hover:text-blue-400 transition-colors"
                >
                  All Articles
                </Link>
              </li>
              <li>
                <Link
                  href="/category/ai-tech"
                  className="hover:text-[#2563EB] dark:hover:text-blue-400 transition-colors"
                >
                  AI &amp; Tech
                </Link>
              </li>
              <li>
                <Link
                  href="/category/startups-biz"
                  className="hover:text-[#2563EB] dark:hover:text-blue-400 transition-colors"
                >
                  Startups &amp; Biz
                </Link>
              </li>
              <li>
                <Link
                  href="/category/design-growth"
                  className="hover:text-[#2563EB] dark:hover:text-blue-400 transition-colors"
                >
                  Design &amp; Growth
                </Link>
              </li>
              <li>
                <Link
                  href="/my-journey"
                  className="hover:text-[#2563EB] dark:hover:text-blue-400 transition-colors"
                >
                  My Journey
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-[#2563EB] dark:hover:text-blue-400 transition-colors"
                >
                  Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Information Pages */}
          <div className="md:col-span-2 flex flex-col gap-3">
            <h3 className="font-heading text-xs uppercase tracking-wider font-bold text-slate-900 dark:text-white">
              Information
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm font-medium">
              {siteConfig.legalLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-[#2563EB] dark:hover:text-blue-400 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/disclosure"
                  className="hover:text-[#2563EB] dark:hover:text-blue-400 transition-colors"
                >
                  Disclosure
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>&copy; {new Date().getFullYear()} Design The Thought. All rights reserved.</p>
          <span className="font-mono text-[#2563EB] dark:text-blue-400 font-semibold">
            designthethought.com
          </span>
        </div>
      </div>
    </footer>
  );
}
