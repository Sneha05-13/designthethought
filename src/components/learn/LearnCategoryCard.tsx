import React from "react";
import Link from "next/link";
import { LearnCategory } from "@/data/learnData";

interface LearnCategoryCardProps {
  category: LearnCategory;
  index: number;
}

export default function LearnCategoryCard({ category, index }: LearnCategoryCardProps) {
  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-[#DFE3EE] dark:border-[#252A3B] bg-[#FFFFFF] dark:bg-[#151822] p-6 sm:p-7 editorial-card">
      <div>
        {/* Top Kicker & Index */}
        <div className="flex items-center justify-between text-2xs font-heading uppercase tracking-widest text-[#5E6270] dark:text-[#9BA1B4] mb-3">
          <span className="flex items-center gap-1.5 font-bold text-[#161822] dark:text-[#F5F6FA]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2B4EFF]" />
            {category.kicker}
          </span>
          <span className="font-heading text-[#7C8191]">0{index + 1}</span>
        </div>

        {/* Title */}
        <h3 className="font-heading text-2xl font-bold tracking-tight text-[#161822] dark:text-[#F5F6FA] mb-2 group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] transition-colors">
          <Link href={`/learn/${category.slug}`}>{category.title}</Link>
        </h3>

        {/* Subtitle */}
        <p className="text-sm text-[#5E6270] dark:text-[#9BA1B4] leading-relaxed mb-5 font-normal">
          {category.subtitle}
        </p>

        {/* Key Topics List */}
        <div className="pt-4 border-t border-[#DFE3EE] dark:border-[#252A3B] mb-5">
          <span className="text-[10px] font-heading uppercase tracking-widest text-[#7C8191] block mb-2">
            Curriculum Core
          </span>
          <ul className="space-y-1.5 text-xs text-[#161822]/90 dark:text-[#F5F6FA]/90">
            {category.keyTopics.slice(0, 4).map((topic, i) => (
              <li key={i} className="flex items-center gap-2">
                <span className="text-[#2B4EFF] text-[10px]">&bull;</span>
                <span>{topic}</span>
              </li>
            ))}
            {category.keyTopics.length > 4 && (
              <li className="text-[11px] font-heading text-[#7C8191] pt-0.5">
                + {category.keyTopics.length - 4} more topics
              </li>
            )}
          </ul>
        </div>
      </div>

      {/* Action Footer */}
      <div className="pt-4 border-t border-[#DFE3EE] dark:border-[#252A3B] flex items-center justify-between">
        <span className="text-2xs font-heading text-[#5E6270] dark:text-[#9BA1B4]">
          {category.topics.length} Structured Modules
        </span>
        <Link
          href={`/learn/${category.slug}`}
          className="text-xs font-heading uppercase tracking-wider font-bold text-[#161822] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] flex items-center gap-1 transition-colors"
        >
          <span>Explore</span>
          <span>&rarr;</span>
        </Link>
      </div>
    </article>
  );
}
