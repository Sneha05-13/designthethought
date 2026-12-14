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
      className="flex flex-col p-6 rounded-[8px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] hover:border-[#A9CCE5] dark:hover:border-[#33536D] editorial-card group h-full"
    >
      <div className="flex justify-between items-start mb-4 gap-2">
        <span className="inline-block px-2.5 py-0.5 rounded-[4px] font-heading text-[11px] uppercase tracking-[0.08em] border border-[#DCE8F1] dark:border-[#24384A] text-[#527D9D] dark:text-[#7DAAC9] bg-[#E5F1FA] dark:bg-[#172837] font-semibold">
          {category}
        </span>
        <div className="flex items-center gap-2 text-xs font-medium text-[#687A89] dark:text-[#9BB0C2]">
          <span>{date}</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" /> {readTime}
          </span>
        </div>
      </div>

      <h3 className="font-heading text-xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-2.5 group-hover:text-[#527D9D] dark:group-hover:text-[#7DAAC9] transition-colors leading-snug">
        {title}
      </h3>

      <p className="text-[#687A89] dark:text-[#9BB0C2] text-sm leading-[1.65] mb-6 flex-1">
        {description}
      </p>

      <div className="pt-3.5 border-t border-[#DCE8F1] dark:border-[#24384A] inline-flex items-center gap-1.5 font-heading text-xs font-semibold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] dark:group-hover:text-[#7DAAC9] mt-auto">
        Read Experience{" "}
        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
}
