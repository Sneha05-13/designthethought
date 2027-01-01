import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AITool } from "@/data/aiTools";

export default function AIToolCard({
  name,
  description,
  category,
  slug,
  pricing,
  bestFor,
  featured,
}: AITool) {
  return (
    <Link
      href={`/ai-hub/tools/${slug}`}
      className={`flex flex-col p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 dtt-card group h-full ${
        featured ? "ring-1 ring-blue-100 dark:ring-blue-900/40" : ""
      }`}
    >
      <div className="flex justify-between items-center mb-4 gap-2">
        <span className="px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200/70 dark:border-blue-800/70 text-[11px] font-semibold text-[#2563EB] dark:text-blue-300">
          {category}
        </span>
        <div className="flex items-center gap-2">
          {featured && (
            <span className="text-[11px] font-semibold text-[#2563EB] dark:text-blue-400">
              Featured ·
            </span>
          )}
          <span className="text-xs font-mono font-medium text-slate-500 dark:text-slate-400">
            {pricing}
          </span>
        </div>
      </div>

      <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-[#2563EB] dark:group-hover:text-blue-400 transition-colors">
        {name}
      </h3>

      <p className="text-slate-600 dark:text-slate-400 text-sm leading-[1.68] mb-5 flex-1">
        {description}
      </p>

      <div className="pt-3.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 mt-auto">
        <span className="text-xs text-slate-500 dark:text-slate-400 truncate">
          {bestFor.split(",")[0]}
        </span>
        <span className="inline-flex items-center gap-1.5 font-heading text-xs font-semibold text-[#2563EB] dark:text-blue-400 shrink-0">
          Review <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
