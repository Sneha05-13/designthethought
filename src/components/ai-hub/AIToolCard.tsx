import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AITool } from "@/data/aiTools";

export default function AIToolCard({ name, description, category, slug, pricing, bestFor, featured }: AITool) {
  return (
    <Link
      href={`/ai-hub/tools/${slug}`}
      className={`flex flex-col p-6 bg-[#FFFFFF] dark:bg-[#1B1B18] border border-[#E7E3DB] dark:border-[#2C2B26] hover:border-[#C87550] editorial-card group h-full ${
        featured ? "border-t-2 border-t-[#C87550]" : ""
      }`}
    >
      <div className="flex justify-between items-center mb-4 gap-2">
        <span className="font-heading text-xs uppercase tracking-[0.1em] text-[#C87550] font-bold">
          {category}
        </span>
        <div className="flex items-center gap-2">
          {featured && (
            <span className="font-heading text-[11px] uppercase tracking-[0.08em] font-bold text-[#85866A]">
              Featured ·
            </span>
          )}
          <span className="text-xs font-heading font-semibold text-[#77746D] dark:text-[#A6A39B]">
            {pricing}
          </span>
        </div>
      </div>

      <h3 className="font-heading text-[21px] font-bold text-[#252522] dark:text-[#F8F7F3] mb-2 group-hover:text-[#C87550] group-hover:underline underline-offset-4 transition-colors">
        {name}
      </h3>

      <p className="text-[#77746D] dark:text-[#A6A39B] text-[15px] leading-[1.68] mb-5 flex-1">
        {description}
      </p>

      <div className="pt-3.5 border-t border-[#E7E3DB] dark:border-[#2C2B26] flex items-center justify-between gap-2 mt-auto">
        <span className="text-xs text-[#77746D] dark:text-[#A6A39B] truncate">
          {bestFor.split(",")[0]}
        </span>
        <span className="inline-flex items-center gap-1.5 font-heading text-xs font-bold text-[#252522] dark:text-[#F8F7F3] group-hover:text-[#C87550] shrink-0">
          Review <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
