import React from "react";
import Link from "next/link";
import { LearnPath } from "@/data/learnData";

interface LearnPathCardProps {
  path: LearnPath;
}

export default function LearnPathCard({ path }: LearnPathCardProps) {
  return (
    <article className="rounded-2xl border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] p-6 sm:p-8 editorial-card">
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-[#DCE8F1] dark:border-[#24384A]">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#527D9D]" />
            <span className="text-2xs font-heading uppercase tracking-widest font-bold text-[#527D9D] dark:text-[#7DAAC9]">
              {path.kicker}
            </span>
          </div>
          <h3 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#283D50] dark:text-[#EAF2F8] mb-2">
            {path.title}
          </h3>
          <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] leading-relaxed font-normal">
            {path.tagline}
          </p>
        </div>

        <div className="flex flex-col gap-1 text-xs font-heading text-[#687A89] dark:text-[#9BB0C2] lg:text-right shrink-0">
          <div>
            Duration: <strong className="text-[#283D50] dark:text-[#EAF2F8]">{path.duration}</strong>
          </div>
          <div>
            Audience:{" "}
            <strong className="text-[#283D50] dark:text-[#EAF2F8]">{path.targetAudience}</strong>
          </div>
        </div>
      </div>

      {/* Steps Grid */}
      <div className="pt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {path.steps.map((step, idx) => (
          <div
            key={idx}
            className="p-4 rounded-xl border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] flex flex-col justify-between"
          >
            <div>
              <span className="text-[10px] font-heading uppercase tracking-widest text-[#527D9D] dark:text-[#7DAAC9] font-bold block mb-1">
                {step.step}
              </span>
              <h4 className="font-heading text-base font-bold text-[#283D50] dark:text-[#EAF2F8] mb-2">
                {step.title}
              </h4>
              <p className="text-xs text-[#687A89] dark:text-[#9BB0C2] leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="pt-6 mt-6 border-t border-[#DCE8F1] dark:border-[#24384A] flex items-center justify-between">
        <span className="text-xs font-heading text-[#687A89] dark:text-[#9BB0C2]">
          Self-paced curriculum · Zero subscription lock-in
        </span>
        <Link
          href={`/learn#categories`}
          className="text-xs font-heading uppercase tracking-wider font-bold text-[#283D50] dark:text-[#EAF2F8] hover:text-[#527D9D] dark:hover:text-[#7DAAC9] flex items-center gap-1.5 transition-colors"
        >
          <span>Start This Path</span>
          <span>&rarr;</span>
        </Link>
      </div>
    </article>
  );
}
