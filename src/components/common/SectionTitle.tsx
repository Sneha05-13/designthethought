import React from "react";

interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  action?: React.ReactNode;
  className?: string;
}

export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = "left",
  action,
  className = "",
}: SectionTitleProps) {
  if (align === "center") {
    return (
      <div className={`text-center max-w-2xl mx-auto mb-10 ${className}`.trim()}>
        {eyebrow && (
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-800/70 text-[11px] font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-300 mb-3">
            {eyebrow}
          </span>
        )}
        <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            {subtitle}
          </p>
        )}
        {action && <div className="mt-5 flex justify-center">{action}</div>}
      </div>
    );
  }

  return (
    <div
      className={`flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 mb-8 border-b border-slate-200/80 dark:border-slate-800 ${className}`.trim()}
    >
      <div className="max-w-2xl">
        {eyebrow && (
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400 mb-1.5">
            {eyebrow}
          </span>
        )}
        <h2 className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
