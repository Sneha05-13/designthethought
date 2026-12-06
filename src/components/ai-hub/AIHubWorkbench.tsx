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
  guide: { title: string; slug: string };
}

const WORKBENCH_OPTIONS: StackOption[] = [
  {
    id: "writing",
    label: "Writing & Drafting",
    tagline: "Outline essays, refine tone, and edit long documents with control.",
    tools: [
      { name: "Claude", slug: "claude", note: "Nuanced prose & large documents" },
      { name: "ChatGPT", slug: "chatgpt", note: "Fast ideation & versatile editing" },
    ],
    primer: { title: "What Is Prompt Engineering?", slug: "what-is-prompt-engineering" },
    guide: { title: "How to Write Better AI Prompts", slug: "prompt-engineering" },
  },
  {
    id: "coding",
    label: "Coding & Systems",
    tagline: "Understand unfamiliar repositories, refactor safely, and ship faster.",
    tools: [
      { name: "Cursor", slug: "cursor", note: "Agentic codebase editing & diffs" },
      { name: "Claude", slug: "claude", note: "Architecture reasoning & TypeScript" },
    ],
    primer: { title: "What Are AI Agents?", slug: "what-are-ai-agents" },
    guide: { title: "AI for Beginners: A Simple Starting Guide", slug: "ai-for-beginners" },
  },
  {
    id: "design",
    label: "Visuals & Decks",
    tagline: "Turn rough concepts into structured slides, layouts, and creative briefs.",
    tools: [
      { name: "Canva AI", slug: "canva", note: "Magic Studio & multi-format resize" },
      { name: "Gamma", slug: "gamma", note: "Rapid structured slide decks & docs" },
    ],
    primer: { title: "What Is Generative AI?", slug: "what-is-generative-ai" },
    guide: { title: "How to Use AI for Content Creation", slug: "ai-content-creation" },
  },
  {
    id: "research",
    label: "Research & Citations",
    tagline: "Verify technical facts against cited web sources and papers.",
    tools: [
      { name: "Perplexity", slug: "perplexity", note: "Citation-backed live AI search" },
      { name: "Gemini", slug: "gemini", note: "Multimodal analysis & Workspace" },
    ],
    primer: { title: "What Is RAG?", slug: "what-is-rag" },
    guide: { title: "How Students Can Use AI Effectively", slug: "ai-for-students" },
  },
  {
    id: "foundations",
    label: "AI Fundamentals",
    tagline: "Start from zero jargon: how tokens, transformers, and models actually work.",
    tools: [
      { name: "ChatGPT", slug: "chatgpt", note: "Interactive Socratic study tutor" },
      { name: "Gemini", slug: "gemini", note: "Long-context summaries & notes" },
    ],
    primer: { title: "What Is Artificial Intelligence?", slug: "what-is-artificial-intelligence" },
    guide: { title: "How Freelancers Can Use AI", slug: "ai-for-freelancers" },
  },
];

export default function AIHubWorkbench() {
  const [selectedId, setSelectedId] = useState<string>("writing");
  const active = WORKBENCH_OPTIONS.find((o) => o.id === selectedId) || WORKBENCH_OPTIONS[0];

  return (
    <div className="bg-[#FFFFFF] dark:bg-[#1B1B18] border border-[#E7E3DB] dark:border-[#2C2B26] border-t-2 border-t-[#252522] dark:border-t-[#C87550] p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-5 border-b border-[#E7E3DB] dark:border-[#2C2B26]">
        <span className="font-heading text-xs uppercase tracking-[0.12em] font-bold text-[#85866A]">
          Interactive Stack Finder · Choose a Workflow Goal
        </span>
        <span className="font-heading text-xs font-semibold text-[#C87550]">
          Curated Tool + Guide Pairing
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
              className={`px-4 py-2 font-heading text-xs font-bold transition-colors cursor-pointer ${
                isSelected
                  ? "bg-[#252522] dark:bg-[#F8F7F3] text-[#F8F7F3] dark:text-[#252522]"
                  : "bg-[#F8F7F3] dark:bg-[#141412] text-[#77746D] dark:text-[#A6A39B] border border-[#E7E3DB] dark:border-[#2C2B26] hover:border-[#C87550] hover:text-[#252522] dark:hover:text-[#F8F7F3]"
              }`}
            >
              0{idx + 1} · {opt.label}
            </button>
          );
        })}
      </div>

      {/* Clean Typographic Pairing Result */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        <div className="md:col-span-6 bg-[#F8F7F3] dark:bg-[#141412] border border-[#E7E3DB] dark:border-[#2C2B26] p-6">
          <span className="font-heading text-[11px] uppercase tracking-[0.12em] font-bold text-[#C87550] block mb-1.5">
            Recommended Tools
          </span>
          <p className="text-sm text-[#77746D] dark:text-[#A6A39B] mb-5 leading-[1.65]">
            {active.tagline}
          </p>
          <div className="divide-y divide-[#E7E3DB] dark:divide-[#2C2B26] border-t border-[#E7E3DB] dark:border-[#2C2B26]">
            {active.tools.map((tool) => (
              <Link
                key={tool.slug}
                href={`/ai-hub/tools/${tool.slug}`}
                className="group flex items-center justify-between gap-3 py-3.5 hover:pl-1 transition-all"
              >
                <div>
                  <span className="font-heading text-base font-bold text-[#252522] dark:text-[#F8F7F3] group-hover:text-[#C87550] group-hover:underline underline-offset-4 block">
                    {tool.name}
                  </span>
                  <span className="text-xs text-[#77746D] dark:text-[#A6A39B]">{tool.note}</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#85866A] group-hover:text-[#C87550] shrink-0" />
              </Link>
            ))}
          </div>
        </div>

        <div className="md:col-span-6 grid grid-rows-2 gap-4">
          <Link
            href={`/ai-hub/basics/${active.primer.slug}`}
            className="group p-6 bg-[#F8F7F3] dark:bg-[#141412] border border-[#E7E3DB] dark:border-[#2C2B26] border-l-2 border-l-[#85866A] hover:border-[#C87550] transition-colors flex flex-col justify-between"
          >
            <span className="font-heading text-[11px] uppercase tracking-[0.12em] font-bold text-[#85866A]">
              Foundational Concept Primer
            </span>
            <div className="flex items-center justify-between gap-3 mt-2">
              <span className="font-heading text-[19px] font-bold text-[#252522] dark:text-[#F8F7F3] group-hover:text-[#C87550] transition-colors">
                {active.primer.title}
              </span>
              <ArrowUpRight className="w-4 h-4 text-[#C87550] shrink-0" />
            </div>
          </Link>

          <Link
            href={`/ai-hub/guides/${active.guide.slug}`}
            className="group p-6 bg-[#F8F7F3] dark:bg-[#141412] border border-[#E7E3DB] dark:border-[#2C2B26] border-l-2 border-l-[#C87550] hover:border-[#C87550] transition-colors flex flex-col justify-between"
          >
            <span className="font-heading text-[11px] uppercase tracking-[0.12em] font-bold text-[#C87550]">
              Step-by-Step Guide
            </span>
            <div className="flex items-center justify-between gap-3 mt-2">
              <span className="font-heading text-[19px] font-bold text-[#252522] dark:text-[#F8F7F3] group-hover:text-[#C87550] transition-colors">
                {active.guide.title}
              </span>
              <ArrowUpRight className="w-4 h-4 text-[#C87550] shrink-0" />
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
