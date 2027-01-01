"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface StackOption {
  id: string;
  label: string;
  tagline: string;
  tools: { name: string; slug: string; note: string }[];
  primer: { title: string; slug: string };
  guide: { title: string; href: string };
}

const WORKBENCH_OPTIONS: StackOption[] = [
  {
    id: "writing",
    label: "Writing & Synthesis",
    tagline: "Outline essays, refine tone, and analyze long documents accurately.",
    tools: [
      { name: "Claude", slug: "claude", note: "Nuanced prose & large context windows" },
      { name: "ChatGPT", slug: "chatgpt", note: "Fast ideation & structured drafting" },
    ],
    primer: { title: "What Is Prompt Engineering?", slug: "what-is-prompt-engineering" },
    guide: {
      title: "How to Write Better AI Prompts",
      href: "/articles/how-to-write-better-ai-prompts",
    },
  },
  {
    id: "coding",
    label: "Coding & AI Agents",
    tagline: "Navigate large repositories, automate multi-file edits, and build agents.",
    tools: [
      { name: "Cursor", slug: "cursor", note: "Agentic IDE editing & codebase index" },
      { name: "Claude", slug: "claude", note: "Systems reasoning & clean refactoring" },
    ],
    primer: { title: "What Are AI Agents?", slug: "what-are-ai-agents" },
    guide: {
      title: "AI for Beginners: A Simple Starting Guide",
      href: "/ai-hub/guides/ai-for-beginners",
    },
  },
  {
    id: "design",
    label: "Visuals & Decks",
    tagline: "Produce clean presentations, layouts, and creative visual drafts quickly.",
    tools: [
      { name: "Canva AI", slug: "canva", note: "Magic Studio & multi-format layouts" },
      { name: "Gamma", slug: "gamma", note: "Structured decks & visual briefs" },
    ],
    primer: { title: "What Is Generative AI?", slug: "what-is-generative-ai" },
    guide: {
      title: "How to Use AI for Content Creation",
      href: "/ai-hub/guides/ai-content-creation",
    },
  },
  {
    id: "research",
    label: "Research & Citations",
    tagline: "Cross-check technical concepts against live sources and RAG systems.",
    tools: [
      { name: "Perplexity", slug: "perplexity", note: "Cited live answer engine" },
      { name: "Gemini", slug: "gemini", note: "Multimodal analysis & synthesis" },
    ],
    primer: { title: "What Is RAG?", slug: "what-is-rag" },
    guide: {
      title: "How Students Can Use AI Effectively",
      href: "/ai-hub/guides/ai-for-students",
    },
  },
  {
    id: "foundations",
    label: "ML & LLM Core",
    tagline: "Master tokens, transformers, embeddings, and foundational AI concepts.",
    tools: [
      { name: "ChatGPT", slug: "chatgpt", note: "Interactive Socratic study tutor" },
      { name: "Gemini", slug: "gemini", note: "Visual diagram explanations & study notes" },
    ],
    primer: { title: "What Is Artificial Intelligence?", slug: "what-is-artificial-intelligence" },
    guide: {
      title: "How Freelancers Can Use AI",
      href: "/ai-hub/guides/ai-for-freelancers",
    },
  },
];

export default function AIHubWorkbench() {
  const [selectedId, setSelectedId] = useState<string>("writing");
  const active = WORKBENCH_OPTIONS.find((o) => o.id === selectedId) || WORKBENCH_OPTIONS[0];

  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-5 border-b border-slate-100 dark:border-slate-800">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
          Interactive Stack Explorer · Pick Your Focus
        </span>
        <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
          Tools + Primers + Workflows
        </span>
      </div>

      {/* Interactive Intent Tabs */}
      <div className="flex flex-wrap gap-2 mb-7" role="tablist" aria-label="Select AI workflow goal">
        {WORKBENCH_OPTIONS.map((opt, idx) => {
          const isSelected = opt.id === selectedId;
          return (
            <button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(opt.id)}
              className={`px-4 py-2 rounded-full font-heading text-xs font-semibold transition-all cursor-pointer ${
                isSelected
                  ? "bg-[#2563EB] text-white shadow-xs shadow-blue-600/20"
                  : "bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 hover:text-[#2563EB] dark:hover:text-blue-400"
              }`}
            >
              0{idx + 1} · {opt.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        <div className="md:col-span-6 rounded-xl bg-slate-50/80 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-6">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400 block mb-1.5">
            Recommended Tools
          </span>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-5 leading-[1.65]">
            {active.tagline}
          </p>
          <div className="divide-y divide-slate-200/70 dark:divide-slate-800 border-t border-slate-200/70 dark:border-slate-800">
            {active.tools.map((tool) => (
              <Link
                key={tool.slug}
                href={`/ai-hub/tools/${tool.slug}`}
                className="group flex items-center justify-between gap-3 py-3.5 hover:pl-1 transition-all"
              >
                <div>
                  <span className="font-heading text-base font-bold text-slate-900 dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-blue-400 block">
                    {tool.name}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">{tool.note}</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#2563EB] dark:group-hover:text-blue-400 shrink-0" />
              </Link>
            ))}
          </div>
        </div>

        <div className="md:col-span-6 grid grid-rows-2 gap-4">
          <Link
            href={`/ai-hub/basics/${active.primer.slug}`}
            className="group p-6 rounded-xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200/80 dark:border-blue-900/60 hover:border-blue-400 dark:hover:border-blue-700 transition-colors flex flex-col justify-between"
          >
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
              Core Primer
            </span>
            <div className="flex items-center justify-between gap-3 mt-2">
              <span className="font-heading text-lg font-bold text-slate-900 dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-blue-400 transition-colors">
                {active.primer.title}
              </span>
              <ArrowUpRight className="w-4 h-4 text-[#2563EB] dark:text-blue-400 shrink-0" />
            </div>
          </Link>

          <Link
            href={active.guide.href}
            className="group p-6 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 transition-colors flex flex-col justify-between"
          >
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
              Practical Workflow Guide
            </span>
            <div className="flex items-center justify-between gap-3 mt-2">
              <span className="font-heading text-lg font-bold text-slate-900 dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-blue-400 transition-colors">
                {active.guide.title}
              </span>
              <ArrowUpRight className="w-4 h-4 text-[#2563EB] dark:text-blue-400 shrink-0" />
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
