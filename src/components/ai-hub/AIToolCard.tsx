import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AITool } from "@/data/aiTools";

export default function AIToolCard({ name, description, category, slug, pricing, bestFor, featured }: AITool) {
  return (
    <Link
      href={`/ai-hub/tools/${slug}`}
      className={`flex flex-col p-6 rounded-[8px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] hover:border-[#A9CCE5] dark:hover:border-[#33536D] editorial-card group h-full ${
        featured ? "border-t-4 border-t-[#527D9D]" : ""
      }`}
    >
      <div className="flex justify-between items-center mb-4 gap-2">
        <span className="px-2.5 py-0.5 rounded-[4px] bg-[#E5F1FA] dark:bg-[#172837] font-mono text-[10px] uppercase tracking-[0.08em] text-[#527D9D] dark:text-[#7DAAC9] font-semibold">
          {category}
        </span>
        <div className="flex items-center gap-2">
          {featured && (
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] font-semibold text-[#527D9D] dark:text-[#7DAAC9]">
              Featured ·
            </span>
          )}
          <span className="text-xs font-mono font-medium text-[#687A89] dark:text-[#9BB0C2]">
            {pricing}
          </span>
        </div>
      </div>

      <h3 className="font-heading text-xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-2 group-hover:text-[#527D9D] dark:group-hover:text-[#7DAAC9] transition-colors">
        {name}
      </h3>

      <p className="text-[#687A89] dark:text-[#9BB0C2] text-sm leading-[1.68] mb-5 flex-1">
        {description}
      </p>

      <div className="pt-3.5 border-t border-[#DCE8F1] dark:border-[#24384A] flex items-center justify-between gap-2 mt-auto">
        <span className="text-xs text-[#687A89] dark:text-[#9BB0C2] truncate">
          {bestFor.split(",")[0]}
        </span>
        <span className="inline-flex items-center gap-1.5 font-heading text-xs font-bold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] shrink-0">
          Review <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
