import Link from "next/link";
import { Clock, ArrowRight } from "lucide-react";
import { AIExperience } from "@/data/aiExperiences";

export default function AIExperienceCard({ title, description, category, slug, readTime, date }: AIExperience) {
  return (
    <Link
      href={`/ai-hub/experiences/${slug}`}
      className="flex flex-col p-6 bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] hover:border-[#C87550] editorial-card group h-full"
    >
      <div className="flex justify-between items-start mb-4 gap-2">
        <span className="inline-block px-2.5 py-0.5 rounded-[3px] font-heading text-[11px] uppercase tracking-[0.08em] border border-[#E7E3DB] dark:border-[#2B2924] text-[#C87550] bg-[#EEEAE2] dark:bg-[#24221E] font-semibold">
          {category}
        </span>
        <div className="flex items-center gap-2 text-xs font-medium text-[#5E5B54] dark:text-[#B5B1A8]">
          <span>{date}</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" /> {readTime}
          </span>
        </div>
      </div>

      <h3 className="font-heading text-xl font-bold text-[#252522] dark:text-[#F2EFE9] mb-2.5 group-hover:text-[#C87550] transition-colors leading-snug">
        {title}
      </h3>

      <p className="text-[#5E5B54] dark:text-[#B5B1A8] text-sm leading-[1.65] mb-6 flex-1">
        {description}
      </p>

      <div className="pt-3.5 border-t border-[#E7E3DB] dark:border-[#2B2924] inline-flex items-center gap-1.5 font-heading text-xs font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] mt-auto">
        Read Experience <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
}
