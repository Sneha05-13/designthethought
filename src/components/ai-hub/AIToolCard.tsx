import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AITool } from "@/data/aiTools";

export default function AIToolCard({ name, description, category, slug, pricing, bestFor, featured }: AITool) {
  return (
    <Link
      href={`/ai-hub/tools/${slug}`}
      className="flex flex-col p-6 bg-[#FFFFFF] dark:bg-[#1B1A17] border border-[#E7E3DB] dark:border-[#2B2924] hover:border-[#C87550] editorial-card group h-full"
    >
      <div className="flex justify-between items-center mb-4 gap-2">
        <span className="inline-block px-2.5 py-0.5 rounded-[3px] font-heading text-[11px] uppercase tracking-[0.08em] border border-[#E7E3DB] dark:border-[#2B2924] text-[#C87550] bg-[#EEEAE2] dark:bg-[#24221E] font-semibold">
          {category}
        </span>
        <div className="flex items-center gap-1.5">
          {featured && (
            <span className="px-2 py-0.5 rounded-[3px] font-heading text-[10px] uppercase tracking-[0.06em] font-semibold bg-[#4E6B5C]/12 text-[#4E6B5C] dark:text-[#7BA08C]">
              Featured
            </span>
          )}
          <span className="text-xs font-heading font-medium text-[#5E5B54] dark:text-[#B5B1A8]">
            {pricing}
          </span>
        </div>
      </div>

      <h3 className="font-heading text-xl font-bold text-[#252522] dark:text-[#F2EFE9] mb-2 group-hover:text-[#C87550] transition-colors">
        {name}
      </h3>

      <p className="text-[#5E5B54] dark:text-[#B5B1A8] text-sm leading-[1.65] mb-5 flex-1">
        {description}
      </p>

      <div className="pt-3.5 border-t border-[#E7E3DB] dark:border-[#2B2924] flex items-center justify-between gap-2 mt-auto">
        <span className="text-xs text-[#77746D] dark:text-[#A6A299] truncate">
          {bestFor.split(",")[0]}
        </span>
        <span className="inline-flex items-center gap-1.5 font-heading text-xs font-semibold text-[#252522] dark:text-[#F2EFE9] group-hover:text-[#C87550] shrink-0">
          Review <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
