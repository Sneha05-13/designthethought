import Link from "next/link";
import { Clock, ArrowRight } from "lucide-react";

interface GuideCardProps {
  title: string;
  description: string;
  category: string;
  slug: string;
  readTime: string;
}

export default function GuideCard({
  title,
  description,
  category,
  slug,
  readTime,
}: GuideCardProps) {
  return (
    <Link
      href={`/ai-hub/guides/${slug}`}
      className="flex flex-col p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 dtt-card group h-full"
    >
      <div className="flex justify-between items-start mb-4 gap-2">
        <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold border border-blue-200/70 dark:border-blue-800/70 text-[#2563EB] dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60">
          {category}
        </span>
        <span className="flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
          <Clock className="w-3 h-3" /> {readTime}
        </span>
      </div>

      <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white mb-2.5 group-hover:text-[#2563EB] dark:group-hover:text-blue-400 transition-colors leading-snug">
        {title}
      </h3>
      <p className="text-slate-600 dark:text-slate-400 text-sm leading-[1.65] mb-6 flex-1">
        {description}
      </p>
      <div className="pt-3.5 border-t border-slate-100 dark:border-slate-800 inline-flex items-center gap-1.5 font-heading text-xs font-semibold text-[#2563EB] dark:text-blue-400 mt-auto">
        Read Guide{" "}
        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
}
