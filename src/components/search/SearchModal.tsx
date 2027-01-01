"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import { editorialArticles, getTechSubcategory } from "@/data/editorialArticles";
// LEARN_PAUSED: import { allSubjects, hasStandaloneChapterPages } from "@/data/learn";
import { aiTools } from "@/data/aiTools";
import { aiBasics } from "@/data/aiBasics";
import { guides } from "@/data/guides";
import { journeyEntries } from "@/data/myJourneyData";
import { developerTools, getToolHref } from "@/data/developerTools";
import { serviceCategories } from "@/data/servicesData";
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

    // LEARN_PAUSED: Learn subjects & chapters excluded from search while Learn section is hidden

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
          url: j.sourceUrl,
        });
      }
    });

    // 4. Developer Toolkit
    developerTools.forEach((tool) => {
      if (
        tool.name.toLowerCase().includes(trimmed) ||
        tool.shortDescription.toLowerCase().includes(trimmed) ||
        tool.keywords.some((kw) => kw.includes(trimmed))
      ) {
        items.push({
          id: `dev-tool-${tool.slug}`,
          title: tool.name,
          subtitle: tool.shortDescription,
          badge: `Developer Toolkit · ${tool.category}`,
          url: getToolHref(tool),
        });
      }
    });

    // 5. Digital Design & Web Development Services
    serviceCategories.forEach((srv) => {
      if (
        srv.title.toLowerCase().includes(trimmed) ||
        srv.description.toLowerCase().includes(trimmed) ||
        srv.included.some((inc) => inc.toLowerCase().includes(trimmed)) ||
        srv.secondaryKeywords.some((kw) => kw.toLowerCase().includes(trimmed)) ||
        trimmed === "services"
      ) {
        items.push({
          id: `service-${srv.slug}`,
          title: srv.title,
          subtitle: srv.description,
          badge: "Service",
          url: srv.href,
        });
      }
    });

    // 6. Platform Hubs (2.0 Sections)
    [
      {
        id: "hub-build-code",
        title: "Build & Code — Python, Web Dev & Projects",
        subtitle: "Tutorials, starter boilerplates, Python with AI, Next.js workflows, and builder logs.",
        badge: "Section",
        url: "/build-and-code",
      },
      {
        id: "hub-tech-explained",
        title: "Tech Explained — AI, Cloud, Networking & Security",
        subtitle: "Plain-English explainers on cloud computing, AI, 5G, databases, and privacy.",
        badge: "Section",
        url: "/tech-explained",
      },
      {
        id: "hub-design-studio",
        title: "Design Studio — UI/UX, Typography, Color & CSS Tools",
        subtitle: "Design system guides, Canva workflows, CSS & contrast generators, and UI services.",
        badge: "Section",
        url: "/design-studio",
      },
    ].forEach((hub) => {
      if (
        hub.title.toLowerCase().includes(trimmed) ||
        hub.subtitle.toLowerCase().includes(trimmed)
      ) {
        items.push(hub);
      }
    });

    // 7. Published Editorial Articles (Tech Articles unified archive)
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
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-slate-950/50 backdrop-blur-xs"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl shadow-slate-900/15 overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center px-5 py-4 border-b border-slate-200 dark:border-slate-800">
          <svg
            className="w-4 h-4 text-[#2563EB] dark:text-blue-400 mr-3 shrink-0"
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
            placeholder="Search AI Hub, Build & Code, Tech Explained, Free Tools, or Design Studio..."
            className="w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden font-sans"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="text-xs font-heading font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white px-2 py-1 cursor-pointer"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={handleClose}
            className="ml-2 text-[10px] font-mono px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 cursor-pointer"
          >
            ESC
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-1.5">
          {query.trim() === "" ? (
            <div className="py-8 px-2 text-center text-slate-600 dark:text-slate-400">
              <p className="font-heading text-base font-bold text-slate-900 dark:text-white mb-1.5">
                Search Design The Thought
              </p>
              <p className="text-xs mb-5">
                Instant lookup across AI Hub, Build &amp; Code, Tech Explained, Free Tools, Design Studio, Services, and My Journey.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {["Python", "Claude", "Cloud", "CSS Gradient", "Startups", "JSON"].map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="px-3.5 py-1.5 rounded-full border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 font-heading text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-blue-300 dark:hover:border-blue-700 hover:text-[#2563EB] dark:hover:text-blue-400 transition-colors cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length > 0 ? (
            <div className="space-y-1.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 px-2 mb-2">
                {results.length} Matching {results.length === 1 ? "Result" : "Results"}
              </p>
              {results.map((item) => (
                <Link
                  key={item.id}
                  href={item.url}
                  onClick={handleClose}
                  className="block p-3.5 rounded-xl hover:bg-blue-50/70 dark:hover:bg-blue-950/30 border border-transparent hover:border-blue-200/80 dark:hover:border-blue-900/60 transition-colors group"
                >
                  <span className="inline-block text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-[#2563EB] dark:text-blue-300 mb-1.5">
                    {item.badge}
                  </span>
                  <h4 className="font-heading text-base font-bold text-slate-900 dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-blue-400 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-1 mt-0.5">
                    {renderInlineFormatting(item.subtitle)}
                  </p>
                </Link>
              ))}
            </div>
          ) : (
            <div className="py-10 text-center text-slate-600 dark:text-slate-400">
              <p className="font-heading text-base font-bold text-slate-900 dark:text-white mb-1">
                No results found for &ldquo;{query}&rdquo;
              </p>
              <p className="text-xs">Check spelling or try broader keywords.</p>
            </div>
          )}
        </div>

        <div className="px-5 py-3 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400">
          <span>AI Hub · Build &amp; Code · Tech Explained · Free Tools · Design Studio</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
