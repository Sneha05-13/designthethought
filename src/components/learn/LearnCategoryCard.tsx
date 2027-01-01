import React from "react";
import Link from "next/link";
import { LearnCategory } from "@/data/learnData";

interface LearnCategoryCardProps {
  category: LearnCategory;
  index: number;
}

export default function LearnCategoryCard({ category, index }: LearnCategoryCardProps) {
  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7 editorial-card">
      <div>
        {/* Top Kicker & Index */}
        <div className="flex items-center justify-between text-2xs font-heading uppercase tracking-widest text-slate-600 dark:text-slate-400 mb-3">
          <span className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-slate-100">
            <span className="w-1.5 h-1.5 rounded-full bg-[#527D9D]" />
            {category.kicker}
          </span>
          <span className="font-heading text-slate-600">0{index + 1}</span>
        </div>

        {/* Title */}
        <h3 className="font-heading text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 mb-2 group-hover:text-[#2563EB] dark:group-hover:text-blue-400 transition-colors">
          <Link href={`/learn/${category.slug}`}>{category.title}</Link>
        </h3>

        {/* Subtitle */}
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5 font-normal">
          {category.subtitle}
        </p>

        {/* Key Topics List */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 mb-5">
          <span className="text-[10px] font-heading uppercase tracking-widest text-slate-600 block mb-2">
            Curriculum Core
          </span>
          <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
            {category.keyTopics.slice(0, 4).map((topic, i) => (
              <li key={i} className="flex items-center gap-2">
                <span className="text-[#2563EB] text-[10px]">&bull;</span>
                <span>{topic}</span>
              </li>
            ))}
            {category.keyTopics.length > 4 && (
              <li className="text-[11px] font-heading text-slate-600 pt-0.5">
                + {category.keyTopics.length - 4} more topics
              </li>
            )}
          </ul>
        </div>
      </div>

      {/* Action Footer */}
      <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <span className="text-2xs font-heading text-slate-600 dark:text-slate-400">
          {category.topics.length} Structured Modules
        </span>
        <Link
          href={`/learn/${category.slug}`}
          className="text-xs font-heading uppercase tracking-wider font-bold text-slate-900 dark:text-slate-100 group-hover:text-[#2563EB] dark:group-hover:text-blue-400 flex items-center gap-1 transition-colors"
        >
          <span>Explore</span>
          <span>&rarr;</span>
        </Link>
      </div>
    </article>
  );
}
