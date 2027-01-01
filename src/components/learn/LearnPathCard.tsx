import React from "react";
import Link from "next/link";
import { LearnPath } from "@/data/learnData";

interface LearnPathCardProps {
  path: LearnPath;
}

export default function LearnPathCard({ path }: LearnPathCardProps) {
  return (
    <article className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 editorial-card">
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#527D9D]" />
            <span className="text-2xs font-heading uppercase tracking-widest font-bold text-[#2563EB] dark:text-blue-400">
              {path.kicker}
            </span>
          </div>
          <h3 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 mb-2">
            {path.title}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
            {path.tagline}
          </p>
        </div>

        <div className="flex flex-col gap-1 text-xs font-heading text-slate-600 dark:text-slate-400 lg:text-right shrink-0">
          <div>
            Duration: <strong className="text-slate-900 dark:text-slate-100">{path.duration}</strong>
          </div>
          <div>
            Audience:{" "}
            <strong className="text-slate-900 dark:text-slate-100">{path.targetAudience}</strong>
          </div>
        </div>
      </div>

      {/* Steps Grid */}
      <div className="pt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {path.steps.map((step, idx) => (
          <div
            key={idx}
            className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950 flex flex-col justify-between"
          >
            <div>
              <span className="text-[10px] font-heading uppercase tracking-widest text-[#2563EB] dark:text-blue-400 font-bold block mb-1">
                {step.step}
              </span>
              <h4 className="font-heading text-base font-bold text-slate-900 dark:text-slate-100 mb-2">
                {step.title}
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="pt-6 mt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <span className="text-xs font-heading text-slate-600 dark:text-slate-400">
          Self-paced curriculum · Zero subscription lock-in
        </span>
        <Link
          href={`/learn#categories`}
          className="text-xs font-heading uppercase tracking-wider font-bold text-slate-900 dark:text-slate-100 hover:text-[#2563EB] dark:hover:text-blue-400 flex items-center gap-1.5 transition-colors"
        >
          <span>Start This Path</span>
          <span>&rarr;</span>
        </Link>
      </div>
    </article>
  );
}
