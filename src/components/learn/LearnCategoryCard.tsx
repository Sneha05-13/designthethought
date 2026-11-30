import React from "react";
import Link from "next/link";
import { LearnCategory } from "@/data/learnData";

interface LearnCategoryCardProps {
  category: LearnCategory;
  index: number;
}

export default function LearnCategoryCard({ category, index }: LearnCategoryCardProps) {
  return (
    <article className="group flex flex-col justify-between border border-neutral-200/90 dark:border-neutral-800/80 bg-white dark:bg-[#11141E] p-6 sm:p-7 hover:border-neutral-400 dark:hover:border-neutral-600 transition-all duration-300">
      <div>
        {/* Top Kicker & Index */}
        <div className="flex items-center justify-between text-2xs font-mono uppercase tracking-widest text-neutral-500 dark:text-neutral-400 mb-3">
          <span className="flex items-center gap-1.5 font-bold text-neutral-800 dark:text-neutral-200">
            <span className="w-1.5 h-1.5 bg-blue-600 dark:bg-blue-400" />
            {category.kicker}
          </span>
          <span className="font-mono text-neutral-400">
            0{index + 1}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-serif text-2xl font-bold tracking-tight text-neutral-950 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          <Link href={`/learn/${category.slug}`}>
            {category.title}
          </Link>
        </h3>

        {/* Subtitle */}
        <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-5 font-normal">
          {category.subtitle}
        </p>

        {/* Key Topics List */}
        <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800/80 mb-5">
          <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block mb-2">
            Curriculum Core
          </span>
          <ul className="space-y-1.5 text-xs text-neutral-700 dark:text-neutral-300 font-sans">
            {category.keyTopics.slice(0, 4).map((topic, i) => (
              <li key={i} className="flex items-center gap-2">
                <span className="text-neutral-400 font-mono text-[10px]">&bull;</span>
                <span>{topic}</span>
              </li>
            ))}
            {category.keyTopics.length > 4 && (
              <li className="text-[11px] font-mono text-neutral-400 pt-0.5">
                + {category.keyTopics.length - 4} more topics
              </li>
            )}
          </ul>
        </div>
      </div>

      {/* Action Footer */}
      <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800/80 flex items-center justify-between">
        <span className="text-2xs font-mono text-neutral-500">
          {category.topics.length} Structured Modules
        </span>
        <Link
          href={`/learn/${category.slug}`}
          className="text-xs font-mono uppercase tracking-wider font-bold text-neutral-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 flex items-center gap-1 transition-colors"
        >
          <span>Explore</span>
          <span>&rarr;</span>
        </Link>
      </div>
    </article>
  );
}
