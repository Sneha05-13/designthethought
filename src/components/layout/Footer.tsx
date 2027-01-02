import React from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";

export default function Footer() {
  return (
    <footer className="w-full bg-[#F8FAFC] dark:bg-slate-950 border-t border-slate-200/80 dark:border-slate-800/80 text-[#64748B] dark:text-slate-400 pt-14 pb-10 mt-auto transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-slate-200/80 dark:border-slate-800">
          {/* Brand Column */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 w-fit group"
            >
              <span className="w-8 h-8 rounded-lg bg-[#3478D4] text-white font-heading font-extrabold text-xs flex items-center justify-center shadow-xs shadow-[#3478D4]/20">
                DT
              </span>
              <span className="font-heading text-xl font-extrabold tracking-tight text-[#172033] dark:text-white group-hover:text-[#2563B0] dark:group-hover:text-blue-400 transition-colors">
                Design The Thought
              </span>
            </Link>

            <p className="font-heading text-sm font-semibold text-[#172033] dark:text-slate-200">
              {siteConfig.tagline}
            </p>

            <p className="text-sm text-[#64748B] dark:text-slate-400 leading-[1.7] max-w-sm">
              {siteConfig.subTagline} Practical tools, clear learning paths, creative
              resources, and real experiments built to help ideas turn into working projects.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={siteConfig.mediumUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-[#3478D4]/50 hover:text-[#2563B0] dark:hover:text-blue-400 text-xs font-heading font-semibold text-[#172033] dark:text-white transition-colors"
                aria-label="Follow Design The Thought on Medium"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
                </svg>
                <span>Medium · @learnwithme24</span>
              </a>
            </div>
          </div>

          {/* Explore Column */}
          <div className="md:col-span-2 flex flex-col gap-3">
            <h3 className="font-heading text-xs uppercase tracking-wider font-bold text-[#172033] dark:text-white">
              Explore
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm font-medium">
              <li>
                <Link
                  href="/developer-tools"
                  className="hover:text-[#2563B0] dark:hover:text-blue-400 transition-colors"
                >
                  Tools
                </Link>
              </li>
              <li>
                <Link
                  href="/build-and-code"
                  className="hover:text-[#1F7550] dark:hover:text-emerald-400 transition-colors"
                >
                  Learn
                </Link>
              </li>
              <li>
                <Link
                  href="/#featured-products"
                  className="hover:text-[#7443A8] dark:hover:text-purple-400 transition-colors"
                >
                  Products
                </Link>
              </li>
            </ul>
          </div>

          {/* Discover Column */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <h3 className="font-heading text-xs uppercase tracking-wider font-bold text-[#172033] dark:text-white">
              Discover
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm font-medium">
              <li>
                <Link
                  href="/ai-hub"
                  className="hover:text-[#A8561C] dark:hover:text-orange-400 transition-colors"
                >
                  AI Resources
                </Link>
              </li>
              <li>
                <Link
                  href="/tech-articles"
                  className="hover:text-[#2563B0] dark:hover:text-blue-400 transition-colors"
                >
                  Articles
                </Link>
              </li>
              <li>
                <Link
                  href="/design-studio"
                  className="hover:text-[#A8561C] dark:hover:text-orange-400 transition-colors"
                >
                  Design Resources
                </Link>
              </li>
            </ul>
          </div>

          {/* Information Column */}
          <div className="md:col-span-2 flex flex-col gap-3">
            <h3 className="font-heading text-xs uppercase tracking-wider font-bold text-[#172033] dark:text-white">
              Information
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm font-medium">
              <li>
                <Link
                  href="/about"
                  className="hover:text-[#2563B0] dark:hover:text-blue-400 transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-[#2563B0] dark:hover:text-blue-400 transition-colors"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-[#2563B0] dark:hover:text-blue-400 transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-[#2563B0] dark:hover:text-blue-400 transition-colors"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link
                  href="/disclosure"
                  className="hover:text-[#2563B0] dark:hover:text-blue-400 transition-colors"
                >
                  Disclosure
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B] dark:text-slate-400">
          <p>&copy; {new Date().getFullYear()} Design The Thought. All rights reserved.</p>
          <span className="font-mono text-[#2563B0] dark:text-blue-400 font-semibold">
            designthethought.com
          </span>
        </div>
      </div>
    </footer>
  );
}
