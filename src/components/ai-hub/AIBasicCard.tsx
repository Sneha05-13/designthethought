import Link from "next/link";
import {
  Clock,
  ArrowRight,
  BrainCircuit,
  Wand2,
  MessageSquareText,
  PenTool,
  Eye,
  Zap,
  Database,
  Bot,
} from "lucide-react";

interface AIBasicCardProps {
  title: string;
  description: string;
  slug: string;
  readTime: string;
  iconName: string;
}

export default function AIBasicCard({
  title,
  description,
  slug,
  readTime,
  iconName,
}: AIBasicCardProps) {
  const getIcon = () => {
    const cls = "w-5 h-5 text-[#2563EB] dark:text-blue-400";
    switch (iconName) {
      case "brain":
        return <BrainCircuit className={cls} />;
      case "wand":
        return <Wand2 className={cls} />;
      case "message":
        return <MessageSquareText className={cls} />;
      case "pen":
        return <PenTool className={cls} />;
      case "eye":
        return <Eye className={cls} />;
      case "zap":
        return <Zap className={cls} />;
      case "database":
        return <Database className={cls} />;
      case "bot":
        return <Bot className={cls} />;
      default:
        return <BrainCircuit className={cls} />;
    }
  };

  return (
    <Link
      href={`/ai-hub/basics/${slug}`}
      className="flex flex-col p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 dtt-card group h-full"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200/70 dark:border-blue-800/70 flex items-center justify-center">
          {getIcon()}
        </div>
        <span className="flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
          <Clock className="w-3 h-3" /> {readTime}
        </span>
      </div>

      <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-[#2563EB] dark:group-hover:text-blue-400 transition-colors leading-snug">
        {title}
      </h3>
      <p className="text-slate-600 dark:text-slate-400 text-sm leading-[1.65] mb-6 flex-1">
        {description}
      </p>
      <div className="pt-3.5 border-t border-slate-100 dark:border-slate-800 inline-flex items-center gap-1.5 font-heading text-xs font-semibold text-[#2563EB] dark:text-blue-400 mt-auto">
        Read Topic{" "}
        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
}
