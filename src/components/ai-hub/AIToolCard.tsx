import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AITool } from "@/data/aiTools";

export default function AIToolCard({ name, description, category, slug, pricing, bestFor, featured }: AITool) {
  return (
    <Link
      href={`/ai-hub/tools/${slug}`}
      className={`flex flex-col p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#151822] border border-[#DFE3EE] dark:border-[#252A3B] hover:border-[#2B4EFF] editorial-card group h-full ${
        featured ? "border-t-4 border-t-[#2B4EFF]" : ""
      }`}
    >
      <div className="flex justify-between items-center mb-4 gap-2">
        <span className="px-2.5 py-0.5 rounded-full bg-[#ECEFF5] dark:bg-[#1D2130] font-mono text-[10px] uppercase tracking-[0.1em] text-[#2B4EFF] dark:text-[#5D7BFF] font-semibold">
          {category}
        </span>
        <div className="flex items-center gap-2">
          {featured && (
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] font-semibold text-[#6D4AFF] dark:text-[#957BFF]">
              Featured ·
            </span>
          )}
          <span className="text-xs font-mono font-medium text-[#5E6270] dark:text-[#A9AEBE]">
            {pricing}
          </span>
        </div>
      </div>

      <h3 className="font-heading text-xl font-bold text-[#161822] dark:text-[#F5F6FA] mb-2 group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] transition-colors">
        {name}
      </h3>

      <p className="text-[#5E6270] dark:text-[#A9AEBE] text-sm leading-[1.68] mb-5 flex-1">
        {description}
      </p>

      <div className="pt-3.5 border-t border-[#DFE3EE] dark:border-[#252A3B] flex items-center justify-between gap-2 mt-auto">
        <span className="text-xs text-[#7C8191] truncate">
          {bestFor.split(",")[0]}
        </span>
        <span className="inline-flex items-center gap-1.5 font-heading text-xs font-bold text-[#161822] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] shrink-0">
          Review <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
