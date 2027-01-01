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
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-[#15212C]/55"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-2xl rounded-[8px] bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] shadow-lg overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center px-5 py-4 border-b border-[#DCE8F1] dark:border-[#24384A]">
          <svg
            className="w-4 h-4 text-[#527D9D] dark:text-[#7DAAC9] mr-3 shrink-0"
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
            className="w-full bg-transparent text-sm text-[#283D50] dark:text-[#EAF2F8] placeholder-[#687A89] focus:outline-hidden font-sans"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="text-xs font-heading font-semibold text-[#687A89] hover:text-[#283D50] dark:hover:text-[#EAF2F8] px-2 py-1 cursor-pointer"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={handleClose}
            className="ml-2 text-[10px] font-mono px-2.5 py-1 rounded-[4px] bg-[#E5F1FA] dark:bg-[#172837] text-[#687A89] dark:text-[#9BB0C2] border border-[#DCE8F1] dark:border-[#24384A] cursor-pointer"
          >
            ESC
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-1.5">
          {query.trim() === "" ? (
            <div className="py-8 px-2 text-center text-[#687A89] dark:text-[#9BB0C2]">
              <p className="font-heading text-base font-bold text-[#283D50] dark:text-[#EAF2F8] mb-1.5">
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
                    className="px-3.5 py-1.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] font-heading text-xs font-semibold text-[#283D50] dark:text-[#EAF2F8] hover:border-[#A9CCE5] hover:text-[#527D9D] transition-colors cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length > 0 ? (
            <div className="space-y-1.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#687A89] px-2 mb-2">
                {results.length} Matching {results.length === 1 ? "Result" : "Results"}
              </p>
              {results.map((item) => (
                <Link
                  key={item.id}
                  href={item.url}
                  onClick={handleClose}
                  className="block p-3 rounded-[6px] hover:bg-[#EAF3FA] dark:hover:bg-[#13222F] border border-transparent hover:border-[#DCE8F1] dark:hover:border-[#24384A] transition-colors group"
                >
                  <span className="inline-block font-mono text-[10px] uppercase tracking-[0.08em] px-2 py-0.5 rounded-[4px] bg-[#E5F1FA] dark:bg-[#172837] text-[#527D9D] dark:text-[#7DAAC9] font-semibold mb-1">
                    {item.badge}
                  </span>
                  <h4 className="font-heading text-base font-bold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#687A89] dark:text-[#9BB0C2] line-clamp-1 mt-0.5">
                    {renderInlineFormatting(item.subtitle)}
                  </p>
                </Link>
              ))}
            </div>
          ) : (
            <div className="py-10 text-center text-[#687A89] dark:text-[#9BB0C2]">
              <p className="font-heading text-base font-bold text-[#283D50] dark:text-[#EAF2F8] mb-1">
                No results found for &ldquo;{query}&rdquo;
              </p>
              <p className="text-xs">Check spelling or try broader keywords.</p>
            </div>
          )}
        </div>

        <div className="px-5 py-3 bg-[#EAF3FA] dark:bg-[#13222F] border-t border-[#DCE8F1] dark:border-[#24384A] flex items-center justify-between text-[11px] font-mono text-[#687A89] dark:text-[#9BB0C2]">
          <span>AI Hub · Tech Articles · My Journey · Learn</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
