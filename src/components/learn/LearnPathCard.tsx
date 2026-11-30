import React from "react";
import Link from "next/link";
import { LearnPath } from "@/data/learnData";

interface LearnPathCardProps {
  path: LearnPath;
}

export default function LearnPathCard({ path }: LearnPathCardProps) {
  return (
    <article className="border border-neutral-200/90 dark:border-neutral-800/80 bg-white dark:bg-[#11141E] p-6 sm:p-8 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors">
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-neutral-200/80 dark:border-neutral-800/80">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 bg-blue-600 dark:bg-blue-400" />
            <span className="text-2xs font-mono uppercase tracking-widest font-bold text-blue-600 dark:text-blue-400">
              {path.kicker}
            </span>
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white mb-2">
            {path.title}
          </h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed font-normal">
            {path.tagline}
          </p>
        </div>

        <div className="flex flex-col gap-1 text-xs font-mono text-neutral-500 lg:text-right shrink-0">
          <div>Duration: <strong className="text-neutral-900 dark:text-white">{path.duration}</strong></div>
          <div>Audience: <strong className="text-neutral-900 dark:text-white">{path.targetAudience}</strong></div>
        </div>
      </div>

      {/* Steps Grid */}
      <div className="pt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {path.steps.map((step, idx) => (
          <div
            key={idx}
            className="p-4 border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/40 flex flex-col justify-between"
          >
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-blue-600 dark:text-blue-400 font-bold block mb-1">
                {step.step}
              </span>
              <h4 className="font-serif text-base font-bold text-neutral-900 dark:text-white mb-2">
                {step.title}
              </h4>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="pt-6 mt-6 border-t border-neutral-100 dark:border-neutral-800/80 flex items-center justify-between">
        <span className="text-xs font-mono text-neutral-500">
          Self-paced curriculum • Zero subscription lock-in
        </span>
        <Link
          href={`/learn#categories`}
          className="text-xs font-mono uppercase tracking-wider font-bold text-neutral-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-1.5 transition-colors"
        >
          <span>Start This Path</span>
          <span>&rarr;</span>
        </Link>
      </div>
    </article>
  );
}
