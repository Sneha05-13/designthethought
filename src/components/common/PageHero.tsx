import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface HeroBreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  breadcrumbs?: HeroBreadcrumbItem[];
  badge?: React.ReactNode;
  title: string;
  titleAccent?: string;
  subtitle: string;
  primaryCta?: {
    label: string;
    href: string;
    icon?: React.ReactNode;
  };
  secondaryCta?: {
    label: string;
    href: string;
    icon?: React.ReactNode;
  };
  align?: "center" | "left";
  children?: React.ReactNode;
}

/**
 * Shared SaaS-editorial hero following Design The Thought's white + sky-blue visual system.
 */
export default function PageHero({
  breadcrumbs,
  badge,
  title,
  titleAccent,
  subtitle,
  primaryCta,
  secondaryCta,
  align = "center",
  children,
}: PageHeroProps) {
  const isCentered = align === "center";

  return (
    <section className="relative w-full overflow-hidden dtt-hero-glow border-b border-slate-200/80 dark:border-slate-800/80 pt-10 pb-14 sm:pt-14 sm:pb-18">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[340px] w-[760px] rounded-full bg-gradient-to-b from-blue-100/75 via-sky-100/45 to-transparent blur-3xl dark:from-blue-900/25 dark:via-sky-900/15"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className={`flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 mb-6 ${
              isCentered ? "justify-center" : ""
            }`}
          >
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <React.Fragment key={`${crumb.label}-${idx}`}>
                  {idx > 0 && (
                    <ChevronRight
                      className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600"
                      aria-hidden="true"
                    />
                  )}
                  {crumb.href && !isLast ? (
                    <Link
                      href={crumb.href}
                      className="hover:text-[#2563EB] dark:hover:text-blue-400 transition-colors"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span
                      className={
                        isLast
                          ? "text-slate-900 dark:text-white font-semibold"
                          : ""
                      }
                    >
                      {crumb.label}
                    </span>
                  )}
                </React.Fragment>
              );
            })}
          </nav>
        )}

        <div className={isCentered ? "max-w-3xl mx-auto text-center" : "max-w-3xl"}>
          {badge && (
            <div className={`mb-5 ${isCentered ? "flex justify-center" : ""}`}>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50/90 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-800/70 text-xs font-semibold text-[#1D4ED8] dark:text-blue-300 shadow-xs">
                {badge}
              </span>
            </div>
          )}

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-[-0.03em] text-slate-900 dark:text-white leading-[1.08] mb-5">
            {title}
            {titleAccent && (
              <>
                {" "}
                <span className="bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] bg-clip-text text-transparent">
                  {titleAccent}
                </span>
              </>
            )}
          </h1>

          <p
            className={`text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-[1.7] ${
              isCentered ? "max-w-2xl mx-auto" : "max-w-2xl"
            }`}
          >
            {subtitle}
          </p>

          {(primaryCta || secondaryCta) && (
            <div
              className={`mt-8 flex flex-wrap items-center gap-3.5 ${
                isCentered ? "justify-center" : ""
              }`}
            >
              {primaryCta && (
                <Link
                  href={primaryCta.href}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-heading text-sm font-semibold shadow-sm shadow-blue-600/25 transition-all"
                >
                  <span>{primaryCta.label}</span>
                  {primaryCta.icon}
                </Link>
              )}
              {secondaryCta && (
                <Link
                  href={secondaryCta.href}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 text-slate-900 dark:text-white hover:text-[#2563EB] dark:hover:text-blue-400 font-heading text-sm font-semibold transition-all"
                >
                  <span>{secondaryCta.label}</span>
                  {secondaryCta.icon}
                </Link>
              )}
            </div>
          )}
        </div>

        {children && <div className="mt-10 sm:mt-12">{children}</div>}
      </div>
    </section>
  );
}
