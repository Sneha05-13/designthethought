"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import { editorialArticles, getTechSubcategory } from "@/data/editorialArticles";
import { allSubjects } from "@/data/learn";
import { aiTools } from "@/data/aiTools";
import { aiBasics } from "@/data/aiBasics";
import { guides } from "@/data/guides";
import { journeyEntries } from "@/data/myJourneyData";
import { renderInlineFormatting } from "@/components/learn/RichText";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SearchResultItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  url: string;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];

    const items: SearchResultItem[] = [];

    // 1. Tech Articles & Series
    allSubjects.forEach((s) => {
      if (
        s.title.toLowerCase().includes(trimmed) ||
        s.shortTitle.toLowerCase().includes(trimmed) ||
        s.tagline.toLowerCase().includes(trimmed)
      ) {
        items.push({
          id: `subject-${s.slug}`,
          title: s.title,
          subtitle: s.tagline,
          badge: "Tech Guide",
          url: `/learn/${s.slug}`,
        });
      }

      s.chapters.forEach((c) => {
        if (
          c.title.toLowerCase().includes(trimmed) ||
          c.summary.toLowerCase().includes(trimmed)
        ) {
          items.push({
            id: `chapter-${s.slug}-${c.slug}`,
            title: `${c.title} (${s.shortTitle})`,
            subtitle: c.summary,
            badge: "Chapter",
            url: `/learn/${s.slug}/${c.slug}`,
          });
        }
      });
    });

    // 2. AI Hub Tools, Basics & Guides
    aiTools.forEach((t) => {
      if (
        t.name.toLowerCase().includes(trimmed) ||
        t.description.toLowerCase().includes(trimmed) ||
        t.category.toLowerCase().includes(trimmed)
      ) {
        items.push({
          id: `ai-tool-${t.slug}`,
          title: t.name,
          subtitle: t.description,
          badge: `AI Hub · ${t.category}`,
          url: `/ai-hub/tools/${t.slug}`,
        });
      }
    });

    aiBasics.forEach((b) => {
      if (
        b.title.toLowerCase().includes(trimmed) ||
        b.description.toLowerCase().includes(trimmed)
      ) {
        items.push({
          id: `ai-basic-${b.slug}`,
          title: b.title,
          subtitle: b.description,
          badge: "AI Explained",
          url: `/ai-hub/basics/${b.slug}`,
        });
      }
    });

    guides.forEach((g) => {
      if (
        g.title.toLowerCase().includes(trimmed) ||
        g.description.toLowerCase().includes(trimmed)
      ) {
        items.push({
          id: `ai-guide-${g.slug}`,
          title: g.title,
          subtitle: g.description,
          badge: "AI Guide",
          url: `/ai-hub/guides/${g.slug}`,
        });
      }
    });

    // 3. My Journey
    journeyEntries.forEach((j) => {
      if (
        j.title.toLowerCase().includes(trimmed) ||
        j.subtitle.toLowerCase().includes(trimmed)
      ) {
        items.push({
          id: `journey-${j.slug}`,
          title: j.title,
          subtitle: j.subtitle,
          badge: "My Journey",
          url: `/my-journey/${j.slug}`,
        });
      }
    });

    // 4. Published Editorial Articles (Tech Articles unified archive)
    editorialArticles.forEach((art) => {
      const sub = getTechSubcategory(art);
      if (
        art.title.toLowerCase().includes(trimmed) ||
        art.subtitle.toLowerCase().includes(trimmed) ||
        art.excerpt.toLowerCase().includes(trimmed) ||
        sub.label.toLowerCase().includes(trimmed)
      ) {
        items.push({
          id: `article-${art.slug}`,
          title: art.title,
          subtitle: art.subtitle || art.excerpt,
          badge: `Tech Articles · ${sub.label}`,
          url: `/articles/${art.slug}`,
        });
      }
    });

    return items.slice(0, 24);
  }, [query]);

  const handleClose = () => {
    setQuery("");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search Design The Thought"
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-[#12141C]/55"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-[#FFFFFF] dark:bg-[#151822] border border-[#DFE3EE] dark:border-[#252A3B] shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center px-5 py-4 border-b border-[#DFE3EE] dark:border-[#252A3B]">
          <svg
            className="w-4 h-4 text-[#2B4EFF] mr-3 shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search AI Hub, Tech Articles, Study Guides, or My Journey..."
            className="w-full bg-transparent text-sm text-[#161822] dark:text-[#F5F6FA] placeholder-[#7C8191] focus:outline-hidden font-sans"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="text-xs font-heading font-semibold text-[#5E6270] hover:text-[#161822] dark:hover:text-[#F5F6FA] px-2 py-1 cursor-pointer"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={handleClose}
            className="ml-2 text-[10px] font-mono px-2.5 py-1 rounded-full bg-[#ECEFF5] dark:bg-[#1D2130] text-[#5E6270] dark:text-[#A9AEBE] border border-[#DFE3EE] dark:border-[#252A3B] cursor-pointer"
          >
            ESC
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-1.5">
          {query.trim() === "" ? (
            <div className="py-8 px-2 text-center text-[#5E6270] dark:text-[#A9AEBE]">
              <p className="font-heading text-base font-bold text-[#161822] dark:text-[#F5F6FA] mb-1.5">
                Search Design The Thought
              </p>
              <p className="text-xs mb-5">
                Instant lookup across AI Hub tools, primers, Tech Articles, Study Guides, and My Journey.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {["Claude", "RAG", "Startups", "Prompt Engineering", "AI Agents", "System Design"].map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="px-3.5 py-1.5 rounded-full border border-[#DFE3EE] dark:border-[#252A3B] bg-[#F7F8FA] dark:bg-[#0E1016] font-heading text-xs font-semibold text-[#161822] dark:text-[#F5F6FA] hover:border-[#2B4EFF] hover:text-[#2B4EFF] transition-colors cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length > 0 ? (
            <div className="space-y-1.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#5E6270] px-2 mb-2">
                {results.length} Matching {results.length === 1 ? "Result" : "Results"}
              </p>
              {results.map((item) => (
                <Link
                  key={item.id}
                  href={item.url}
                  onClick={handleClose}
                  className="block p-3 rounded-xl hover:bg-[#F7F8FA] dark:hover:bg-[#0E1016] border border-transparent hover:border-[#DFE3EE] dark:hover:border-[#252A3B] transition-colors group"
                >
                  <span className="inline-block font-mono text-[10px] uppercase tracking-[0.08em] px-2 py-0.5 rounded-full bg-[#ECEFF5] dark:bg-[#1D2130] text-[#2B4EFF] dark:text-[#5D7BFF] font-semibold mb-1">
                    {item.badge}
                  </span>
                  <h4 className="font-heading text-base font-bold text-[#161822] dark:text-[#F5F6FA] group-hover:text-[#2B4EFF] transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#5E6270] dark:text-[#A9AEBE] line-clamp-1 mt-0.5">
                    {renderInlineFormatting(item.subtitle)}
                  </p>
                </Link>
              ))}
            </div>
          ) : (
            <div className="py-10 text-center text-[#5E6270]">
              <p className="font-heading text-base font-bold text-[#161822] dark:text-[#F5F6FA] mb-1">
                No results found for &ldquo;{query}&rdquo;
              </p>
              <p className="text-xs">Check spelling or try broader keywords.</p>
            </div>
          )}
        </div>

        <div className="px-5 py-3 bg-[#F7F8FA] dark:bg-[#0E1016] border-t border-[#DFE3EE] dark:border-[#252A3B] flex items-center justify-between text-[11px] font-mono text-[#5E6270] dark:text-[#A9AEBE]">
          <span>AI Hub · Tech Articles · My Journey · Learn</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
