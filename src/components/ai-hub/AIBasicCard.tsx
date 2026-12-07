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
    const cls = "w-5 h-5 text-[#2B4EFF] dark:text-[#5D7BFF]";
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
      className="flex flex-col p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#151822] border border-[#DFE3EE] dark:border-[#252A3B] hover:border-[#2B4EFF] editorial-card group h-full"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="w-10 h-10 rounded-xl bg-[#ECEFF5] dark:bg-[#1D2130] border border-[#DFE3EE] dark:border-[#252A3B] flex items-center justify-center group-hover:border-[#2B4EFF]/50 transition-colors">
          {getIcon()}
        </div>
        <span className="flex items-center gap-1 text-xs font-heading font-medium text-[#5E6270] dark:text-[#9BA1B4]">
          <Clock className="w-3 h-3" /> {readTime}
        </span>
      </div>

      <h3 className="font-heading text-xl font-bold text-[#161822] dark:text-[#F5F6FA] mb-2 group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] transition-colors leading-snug">
        {title}
      </h3>
      <p className="text-[#5E6270] dark:text-[#9BA1B4] text-sm leading-[1.65] mb-6 flex-1">
        {description}
      </p>
      <div className="pt-3.5 border-t border-[#DFE3EE] dark:border-[#252A3B] inline-flex items-center gap-1.5 font-heading text-xs font-semibold text-[#161822] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] dark:group-hover:text-[#5D7BFF] mt-auto">
        Read Topic{" "}
        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
}
