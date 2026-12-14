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
    const cls = "w-5 h-5 text-[#527D9D] dark:text-[#7DAAC9]";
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
      className="flex flex-col p-6 rounded-[8px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] hover:border-[#A9CCE5] dark:hover:border-[#33536D] editorial-card group h-full"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="w-10 h-10 rounded-[6px] bg-[#E5F1FA] dark:bg-[#172837] border border-[#DCE8F1] dark:border-[#24384A] flex items-center justify-center group-hover:border-[#A9CCE5] transition-colors">
          {getIcon()}
        </div>
        <span className="flex items-center gap-1 text-xs font-heading font-medium text-[#687A89] dark:text-[#9BB0C2]">
          <Clock className="w-3 h-3" /> {readTime}
        </span>
      </div>

      <h3 className="font-heading text-xl font-bold text-[#283D50] dark:text-[#EAF2F8] mb-2 group-hover:text-[#527D9D] dark:group-hover:text-[#7DAAC9] transition-colors leading-snug">
        {title}
      </h3>
      <p className="text-[#687A89] dark:text-[#9BB0C2] text-sm leading-[1.65] mb-6 flex-1">
        {description}
      </p>
      <div className="pt-3.5 border-t border-[#DCE8F1] dark:border-[#24384A] inline-flex items-center gap-1.5 font-heading text-xs font-semibold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] dark:group-hover:text-[#7DAAC9] mt-auto">
        Read Topic{" "}
        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
}
