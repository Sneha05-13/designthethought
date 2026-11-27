"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import { editorialArticles } from "@/data/editorialArticles";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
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

  // Derive search results directly during render without cascading useEffect renders
  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];
    return editorialArticles.filter((art) => {
      return (
        art.title.toLowerCase().includes(trimmed) ||
        art.subtitle.toLowerCase().includes(trimmed) ||
        art.excerpt.toLowerCase().includes(trimmed) ||
        art.category.toLowerCase().includes(trimmed)
      );
    });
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
      aria-label="Search articles"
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
            placeholder="Search AI, startups, business models, design systems..."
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
                Try searching for &quot;prompting&quot;, &quot;CAC&quot;, &quot;Pinterest&quot;, &quot;PMF&quot;, or &quot;agents&quot;.
              </p>
            </div>
          ) : results.length > 0 ? (
            <div className="space-y-1.5">
              <p className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 px-2 mb-2">
                {results.length} Matching {results.length === 1 ? "Dispatch" : "Dispatches"}
              </p>
              {results.map((article) => (
                <Link
                  key={article.slug}
                  href={`/articles/${article.slug}`}
                  onClick={handleClose}
                  className="block p-3 hover:bg-neutral-50 dark:hover:bg-neutral-900/60 border border-transparent hover:border-neutral-200 dark:hover:border-neutral-800 transition-colors group"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700">
                      {article.category}
                    </span>
                    <span className="text-xs font-mono text-neutral-400">
                      • {article.readTime}
                    </span>
                  </div>
                  <h4 className="font-serif text-base font-normal text-neutral-900 dark:text-white group-hover:underline underline-offset-2 transition-colors">
                    {article.title}
                  </h4>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-1 mt-0.5 font-sans">
                    {article.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          ) : (
            <div className="py-12 text-center text-neutral-500 dark:text-neutral-400">
              <p className="font-serif text-base text-neutral-800 dark:text-neutral-200 mb-1">
                No dispatches found matching &quot;{query}&quot;
              </p>
              <p className="text-xs text-neutral-400">
                Verify query or browse our{" "}
                <Link
                  href="/ai-tech"
                  onClick={handleClose}
                  className="text-neutral-900 dark:text-white underline underline-offset-2"
                >
                  AI &amp; Tech
                </Link>{" "}
                or{" "}
                <Link
                  href="/startups-biz"
                  onClick={handleClose}
                  className="text-neutral-900 dark:text-white underline underline-offset-2"
                >
                  Startups &amp; Biz
                </Link>{" "}
                desks.
              </p>
            </div>
          )}
        </div>

        {/* Footer info in Modal */}
        <div className="px-4 py-2.5 bg-neutral-50 dark:bg-neutral-900/80 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between text-xs font-mono text-neutral-500">
          <span>Search articles across all editorial desks</span>
          <span className="hidden sm:inline">Press ESC to dismiss</span>
        </div>
      </div>
    </div>
  );
}
