import Link from "next/link";
import { Clock, ArrowRight } from "lucide-react";
import { AIExperience } from "@/data/aiExperiences";

export default function AIExperienceCard({
  title,
  description,
  category,
  slug,
  readTime,
  date,
}: AIExperience) {
  return (
    <Link
      href={`/ai-hub/experiences/${slug}`}
      className="flex flex-col p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#151822] border border-[#DFE3EE] dark:border-[#252A3B] hover:border-[#2B4EFF] editorial-card group h-full"
    >
      <div className="flex justify-between items-start mb-4 gap-2">
        <span className="inline-block px-2.5 py-0.5 rounded-full font-heading text-[11px] uppercase tracking-[0.08em] border border-[#DFE3EE] dark:border-[#252A3B] text-[#6D4AFF] dark:text-[#957BFF] bg-[#ECEFF5] dark:bg-[#1D2130] font-semibold">
          {category}
        </span>
        <div className="flex items-center gap-2 text-xs font-medium text-[#5E6270] dark:text-[#9BA1B4]">
          <span>{date}</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" /> {readTime}
          </span>
        </div>
      </div>

      <h3 className="font-heading text-xl font-bold text-[#161822] dark:text-[#F5F6FA] mb-2.5 group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] transition-colors leading-snug">
        {title}
      </h3>

      <p className="text-[#5E6270] dark:text-[#9BA1B4] text-sm leading-[1.65] mb-6 flex-1">
        {description}
      </p>

      <div className="pt-3.5 border-t border-[#DFE3EE] dark:border-[#252A3B] inline-flex items-center gap-1.5 font-heading text-xs font-semibold text-[#161822] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] mt-auto">
        Read Experience{" "}
        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
}
