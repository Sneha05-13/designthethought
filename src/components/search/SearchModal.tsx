"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import { editorialArticles } from "@/data/editorialArticles";
import { allSubjects } from "@/data/learn";
import { aiTools } from "@/data/aiTools";
import { digitalProducts } from "@/data/products";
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
  badgeColor: string;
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

  // Derive comprehensive search results across Subjects, Chapters, AI Hub, Store, and Articles
  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];

    const items: SearchResultItem[] = [];

    // 1. Learn Subjects (All 18 Subjects)
    allSubjects.forEach((s) => {
      if (
        s.title.toLowerCase().includes(trimmed) ||
        s.shortTitle.toLowerCase().includes(trimmed) ||
        s.tagline.toLowerCase().includes(trimmed) ||
        s.description.toLowerCase().includes(trimmed)
      ) {
        items.push({
          id: `subject-${s.slug}`,
          title: s.title,
          subtitle: s.tagline || s.description,
          badge: s.domain,
          badgeColor: "bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300 border-blue-200 dark:border-blue-900",
          url: `/learn/${s.slug}`,
        });
      }

      // Check chapters inside this subject
      s.chapters.forEach((c) => {
        if (
          c.title.toLowerCase().includes(trimmed) ||
          c.subtitle.toLowerCase().includes(trimmed) ||
          c.summary.toLowerCase().includes(trimmed)
        ) {
          items.push({
            id: `chapter-${s.slug}-${c.slug}`,
            title: `${c.title} (${s.shortTitle} Ch. ${c.chapterNumber})`,
            subtitle: c.summary || c.subtitle,
            badge: "Chapter",
            badgeColor: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 border-emerald-200 dark:border-emerald-900",
            url: `/learn/${s.slug}/${c.slug}`,
          });
        }
      });
    });

    // 2. AI Tools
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
          badge: "AI Tool",
          badgeColor: "bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-300 border-purple-200 dark:border-purple-900",
          url: `/ai-hub/tools/${t.slug}`,
        });
      }
    });

    // 3. Digital Store Products
    digitalProducts.forEach((p) => {
      if (
        p.title.toLowerCase().includes(trimmed) ||
        p.subtitle.toLowerCase().includes(trimmed) ||
        p.category.toLowerCase().includes(trimmed)
      ) {
        items.push({
          id: `product-${p.slug}`,
          title: p.title,
          subtitle: p.subtitle,
          badge: "Store Product",
          badgeColor: "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300 border-amber-200 dark:border-amber-900",
          url: `/store/${p.slug}`,
        });
      }
    });

    // 4. Published Editorial Articles
    editorialArticles.forEach((art) => {
      if (
        art.title.toLowerCase().includes(trimmed) ||
        art.subtitle.toLowerCase().includes(trimmed) ||
        art.excerpt.toLowerCase().includes(trimmed)
      ) {
        items.push({
          id: `article-${art.slug}`,
          title: art.title,
          subtitle: art.subtitle || art.excerpt,
          badge: "Article",
          badgeColor: "bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300 border-neutral-200 dark:border-neutral-700",
          url: `/articles/${art.slug}`,
        });
      }
    });

    return items;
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
      aria-label="Search platform"
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/60 backdrop-blur-xs transition-opacity"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-2xl bg-white dark:bg-[#0E111A] border border-neutral-200 dark:border-neutral-800 shadow-2xl overflow-hidden flex flex-col max-h-[80vh] animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-neutral-200 dark:border-neutral-800">
          <svg
            className="w-4 h-4 text-neutral-400 mr-3 shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Cloud, Machine Learning, Web Dev, AI tools, or products..."
            className="w-full bg-transparent text-sm text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-500 focus:outline-hidden font-sans"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="text-xs font-mono text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 px-2 py-1 cursor-pointer"
            >
              Clear
            </button>
          )}
          <button
            onClick={handleClose}
            className="ml-2 text-[10px] font-mono px-2 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white border border-neutral-200 dark:border-neutral-700 cursor-pointer"
          >
            ESC
          </button>
        </div>

        {/* Results Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {query.trim() === "" ? (
            <div className="py-12 text-center text-neutral-400 dark:text-neutral-500 text-sm">
              <p className="font-serif text-base text-neutral-800 dark:text-neutral-200 mb-1">
                Search Design The Thought
              </p>
              <p className="text-xs font-mono text-neutral-500">
                Try searching for &quot;Cloud&quot;, &quot;Gradient Descent&quot;, &quot;Next.js&quot;, &quot;Claude&quot;, or &quot;Notion&quot;.
              </p>
            </div>
          ) : results.length > 0 ? (
            <div className="space-y-1.5">
              <p className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 px-2 mb-2">
                {results.length} Matching {results.length === 1 ? "Result" : "Results"}
              </p>
              {results.map((item) => (
                <Link
                  key={item.id}
                  href={item.url}
                  onClick={handleClose}
                  className="block p-3 hover:bg-neutral-50 dark:hover:bg-neutral-900/60 border border-transparent hover:border-neutral-200 dark:hover:border-neutral-800 transition-colors group"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 border ${item.badgeColor}`}>
                      {item.badge}
                    </span>
                  </div>
                  <h4 className="font-serif text-base font-bold text-neutral-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-1 mt-0.5">
                    {renderInlineFormatting(item.subtitle)}
                  </p>
                </Link>
              ))}
            </div>
          ) : (
            <div className="py-12 text-center text-neutral-400 dark:text-neutral-500">
              <p className="font-serif text-base mb-1">No results found for &ldquo;{query}&rdquo;</p>
              <p className="text-xs font-mono">Check spelling or search for broader keywords.</p>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2.5 bg-neutral-50 dark:bg-neutral-900/40 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between text-2xs font-mono text-neutral-400">
          <span>AI Hub • Learn Library • Digital Store</span>
          <span>Press ESC to close</span>
        </div>
      </div>
    </div>
  );
}
