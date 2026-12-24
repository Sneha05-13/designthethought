"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Lock, Search, X } from "lucide-react";
import {
  developerToolCategories,
  developerTools,
  getToolHref,
} from "@/data/developerTools";
import ToolIcon from "./ToolIcon";

export default function DeveloperToolkitExplorer() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const filteredTools = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return developerTools.filter((tool) => {
      const catMatch =
        selectedCategory === "all" || tool.categoryId === selectedCategory;
      if (!catMatch) return false;
      if (!trimmed) return true;
      return (
        tool.name.toLowerCase().includes(trimmed) ||
        tool.shortDescription.toLowerCase().includes(trimmed) ||
        tool.category.toLowerCase().includes(trimmed) ||
        tool.keywords.some((kw) => kw.includes(trimmed))
      );
    });
  }, [query, selectedCategory]);

  return (
    <div className="space-y-12">
      {/* Search Bar */}
      <div className="max-w-2xl">
        <label htmlFor="developer-toolkit-search" className="sr-only">
          Search developer tools
        </label>
        <div className="relative flex items-center">
          <Search
            className="w-4 h-4 text-[#527D9D] dark:text-[#7DAAC9] absolute left-4 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="developer-toolkit-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Find a tool (e.g., gradient, contrast, SQL, regex, .gitignore, UUID, JSON)..."
            className="w-full h-12 pl-11 pr-10 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-sm sm:text-[15px] text-[#283D50] dark:text-[#EAF2F8] placeholder:text-[#687A89]/65 dark:placeholder:text-[#9BB0C2]/55 focus:outline-none focus:border-[#527D9D] focus:ring-2 focus:ring-[#D3E8F7] dark:focus:ring-[#1E3346] transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear tool search"
              className="absolute right-3 p-1 rounded hover:bg-[#EAF3FA] dark:hover:bg-[#13222F] text-[#687A89] dark:text-[#9BB0C2] cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
        <p className="mt-2.5 flex items-center gap-1.5 text-xs font-mono text-[#687A89] dark:text-[#9BB0C2]">
          <Lock className="w-3.5 h-3.5 text-[#527D9D] dark:text-[#7DAAC9]" aria-hidden="true" />
          <span>100% browser-based execution. Inputs never leave your device.</span>
        </p>
      </div>

      {/* Category Hubs */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h2 className="font-heading text-sm uppercase tracking-[0.09em] font-bold text-[#527D9D] dark:text-[#7DAAC9]">
            Tool Categories ({developerToolCategories.length})
          </h2>
          <span className="text-xs font-mono text-[#687A89] dark:text-[#9BB0C2]">
            {developerTools.length} Working Tools
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {developerToolCategories.map((cat) => {
            const inner = (
              <>
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-mono uppercase tracking-[0.08em] font-bold px-2 py-0.5 rounded-[4px] bg-[#D3E8F7] dark:bg-[#1E3346] text-[#283D50] dark:text-[#EAF2F8]">
                      {cat.badge}
                    </span>
                  </div>
                  <h3 className="font-heading text-sm font-bold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] dark:group-hover:text-[#7DAAC9] mb-1 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-[#687A89] dark:text-[#9BB0C2] leading-relaxed">
                    {cat.description}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-heading font-semibold text-[#527D9D] dark:text-[#7DAAC9]">
                  <span>{cat.id === "json-data" ? "Filter tools" : "Browse category"}</span>
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </span>
              </>
            );

            if (cat.id === "json-data") {
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory("json-data")}
                  className="group text-left p-4 rounded-[8px] border border-[#A9CCE5] dark:border-[#3E6482] bg-[#FFFFFF] dark:bg-[#15212C] editorial-card flex flex-col justify-between cursor-pointer"
                >
                  {inner}
                </button>
              );
            }

            return (
              <Link
                key={cat.id}
                href={cat.href}
                className="group p-4 rounded-[8px] border border-[#A9CCE5] dark:border-[#3E6482] bg-[#FFFFFF] dark:bg-[#15212C] editorial-card flex flex-col justify-between"
              >
                {inner}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Filter Tabs + Full Tools Grid */}
      <div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5 pb-3 border-b border-[#DCE8F1] dark:border-[#24384A]">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#527D9D] dark:text-[#7DAAC9] font-semibold block mb-1">
              Developer Toolkit Directory
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#283D50] dark:text-[#EAF2F8]">
              Available Tools ({filteredTools.length})
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`px-3 py-1.5 rounded-[5px] border text-xs font-heading font-semibold cursor-pointer transition-colors ${
                selectedCategory === "all"
                  ? "border-[#527D9D] bg-[#283D50] dark:bg-[#527D9D] text-white"
                  : "border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C]"
              }`}
            >
              All ({developerTools.length})
            </button>
            {developerToolCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-[5px] border text-xs font-heading font-semibold cursor-pointer transition-colors ${
                  selectedCategory === cat.id
                    ? "border-[#527D9D] bg-[#283D50] dark:bg-[#527D9D] text-white"
                    : "border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C]"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {filteredTools.length === 0 ? (
          <div className="p-8 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-center">
            <p className="font-heading font-semibold text-[#283D50] dark:text-[#EAF2F8] mb-2">
              No tools match &ldquo;{query}&rdquo;
            </p>
            <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] mb-4">
              Try searching for JSON, CSV, Gradient, Contrast, SQL, .gitignore, Cron, Regex, Hash, or UUID.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategory("all");
              }}
              className="px-4 py-2 rounded-[6px] bg-[#283D50] dark:bg-[#527D9D] text-white text-xs font-heading font-semibold cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTools.map((tool) => (
              <Link
                key={tool.slug}
                href={getToolHref(tool)}
                className="group p-6 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] editorial-card flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-10 h-10 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] text-[#527D9D] dark:text-[#7DAAC9] flex items-center justify-center group-hover:bg-[#E5F1FA] dark:group-hover:bg-[#172837] transition-colors">
                      <ToolIcon name={tool.iconName} className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.08em] font-semibold px-2 py-0.5 rounded bg-[#EAF3FA] dark:bg-[#13222F] text-[#527D9D] dark:text-[#7DAAC9]">
                      {tool.category}
                    </span>
                  </div>

                  <h3 className="font-heading text-lg font-bold text-[#283D50] dark:text-[#EAF2F8] group-hover:text-[#527D9D] dark:group-hover:text-[#7DAAC9] transition-colors mb-2">
                    {tool.name}
                  </h3>
                  <p className="text-sm text-[#687A89] dark:text-[#9BB0C2] leading-relaxed">
                    {tool.shortDescription}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#DCE8F1] dark:border-[#24384A] flex items-center justify-between text-xs font-heading font-semibold text-[#527D9D] dark:text-[#7DAAC9]">
                  <span>Open {tool.name}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
