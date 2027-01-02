import React from "react";
import Link from "next/link";
import { ArrowRight, Compass, Hammer, Lightbulb, Sparkles } from "lucide-react";

const journeySteps = [
  {
    label: "THINK",
    caption: "Question how things work",
    bg: "bg-[#E8F2FF] dark:bg-blue-950/50",
    border: "border-[#3478D4]/25 dark:border-blue-800/60",
    iconColor: "text-[#3478D4]",
    textColor: "text-[#2563B0] dark:text-blue-300",
    icon: Lightbulb,
  },
  {
    label: "EXPLORE",
    caption: "Test tools and concepts",
    bg: "bg-[#E5F7EF] dark:bg-emerald-950/45",
    border: "border-[#32966B]/25 dark:border-emerald-800/60",
    iconColor: "text-[#32966B]",
    textColor: "text-[#1F7550] dark:text-emerald-300",
    icon: Compass,
  },
  {
    label: "BUILD",
    caption: "Turn notes into code & UI",
    bg: "bg-[#F2EAFE] dark:bg-purple-950/45",
    border: "border-[#9665C9]/25 dark:border-purple-800/60",
    iconColor: "text-[#9665C9]",
    textColor: "text-[#7443A8] dark:text-purple-300",
    icon: Hammer,
  },
  {
    label: "CREATE",
    caption: "Share practical work",
    bg: "bg-[#FFF0E5] dark:bg-orange-950/45",
    border: "border-[#E28B4D]/25 dark:border-orange-800/60",
    iconColor: "text-[#E28B4D]",
    textColor: "text-[#A8561C] dark:text-orange-300",
    icon: Sparkles,
  },
];

export default function BuildJourneySection() {
  return (
    <section className="w-full bg-white dark:bg-slate-950 border-b border-slate-200/80 dark:border-slate-800 py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="inline-block px-3 py-1 rounded-full bg-[#F8FAFC] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[#64748B] dark:text-slate-300 text-xs font-heading font-semibold mb-4">
            About Design The Thought
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172033] dark:text-white leading-tight mb-4">
            Every useful thing starts with an idea.
          </h2>
          <p className="text-base sm:text-lg text-[#64748B] dark:text-slate-400 leading-[1.7] max-w-2xl mx-auto">
            Design The Thought is a space for exploring technology, experimenting with ideas
            and creating things that work.
          </p>
        </div>

        {/* Visual Representation: THINK -> EXPLORE -> BUILD -> CREATE */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto mb-10">
          {journeySteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={step.label}
                className={`relative rounded-2xl ${step.bg} border ${step.border} p-5 flex flex-col items-center text-center`}
              >
                <div className="w-11 h-11 rounded-2xl bg-white dark:bg-slate-900 flex items-center justify-center shadow-2xs mb-3.5">
                  <Icon className={`w-5 h-5 ${step.iconColor}`} aria-hidden="true" />
                </div>
                <span className={`font-mono text-xs font-extrabold tracking-[0.14em] ${step.textColor} mb-1`}>
                  0{index + 1} · {step.label}
                </span>
                <p className="text-xs text-[#172033]/80 dark:text-slate-300 font-medium">
                  {step.caption}
                </p>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/my-journey"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#172033] hover:bg-[#3478D4] dark:bg-[#3478D4] dark:hover:bg-[#2563B0] text-white font-heading text-sm font-semibold transition-colors"
          >
            <span>Discover Our Journey</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 text-[#172033] dark:text-white font-heading text-sm font-semibold transition-colors"
          >
            <span>About the Publication</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
