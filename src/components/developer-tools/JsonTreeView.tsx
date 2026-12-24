"use client";

import React, { useState, useMemo } from "react";
import { ChevronDown, ChevronRight, Copy, Check, Search } from "lucide-react";
import { getJsonValueType } from "@/lib/developer-tools/jsonTools";

interface JsonTreeViewProps {
  data: unknown;
}

const MAX_CHILDREN_BATCH = 100;

function matchesSearch(keyLabel: string, value: unknown, query: string): boolean {
  if (!query) return true;
  const q = query.toLowerCase();
  if (keyLabel.toLowerCase().includes(q)) return true;

  if (value === null) return "null".includes(q);
  if (typeof value !== "object") {
    return String(value).toLowerCase().includes(q);
  }
  if (Array.isArray(value)) {
    return value.some((item, idx) => matchesSearch(`[${idx}]`, item, q));
  }
  return Object.entries(value as Record<string, unknown>).some(([k, v]) =>
    matchesSearch(k, v, q)
  );
}

interface TreeNodeProps {
  nodeKey: string;
  value: unknown;
  path: string;
  depth: number;
  defaultOpen: boolean | "auto";
  searchQuery: string;
}

function TypeBadge({ type }: { type: string }) {
  const badgeStyles: Record<string, string> = {
    object: "bg-[#E5F1FA] dark:bg-[#172837] text-[#527D9D] dark:text-[#7DAAC9]",
    array: "bg-[#E5F1FA] dark:bg-[#172837] text-[#527D9D] dark:text-[#7DAAC9]",
    string: "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300",
    number: "bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300",
    boolean: "bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300",
    null: "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300",
  };

  return (
    <span
      className={`text-[10px] font-mono uppercase px-1.5 py-0.5 rounded-[3px] font-semibold shrink-0 ${
        badgeStyles[type] || badgeStyles.null
      }`}
    >
      {type}
    </span>
  );
}

function TreeNode({
  nodeKey,
  value,
  path,
  depth,
  defaultOpen,
  searchQuery,
}: TreeNodeProps) {
  const type = getJsonValueType(value);
  const isContainer = type === "object" || type === "array";

  const [isOpen, setIsOpen] = useState<boolean>(() => {
    if (!isContainer) return false;
    if (defaultOpen === "auto") return depth < 2;
    return defaultOpen;
  });
  const [visibleLimit, setVisibleLimit] = useState<number>(MAX_CHILDREN_BATCH);
  const [copiedPath, setCopiedPath] = useState(false);

  const effectiveOpen = searchQuery.length > 0 ? true : isOpen;

  const entries = useMemo(() => {
    if (!isContainer) return [] as Array<[string, unknown]>;
    if (Array.isArray(value)) {
      return value.map((item, idx) => [String(idx), item] as [string, unknown]);
    }
    return Object.entries(value as Record<string, unknown>);
  }, [isContainer, value]);

  const filteredEntries = useMemo(() => {
    if (!searchQuery) return entries;
    return entries.filter(([k, v]) => matchesSearch(k, v, searchQuery));
  }, [entries, searchQuery]);

  const handleCopyValue = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const payload =
      typeof value === "string" ? value : JSON.stringify(value, null, 2);
    try {
      await navigator.clipboard.writeText(payload);
      setCopiedPath(true);
      setTimeout(() => setCopiedPath(false), 1500);
    } catch {
      setCopiedPath(false);
    }
  };

  if (!isContainer) {
    const formattedValue =
      type === "string"
        ? `"${String(value)}"`
        : value === null
          ? "null"
          : String(value);

    const valueColor =
      type === "string"
        ? "text-emerald-700 dark:text-emerald-300"
        : type === "number"
          ? "text-sky-700 dark:text-sky-300"
          : type === "boolean"
            ? "text-amber-700 dark:text-amber-300"
            : "text-[#687A89] dark:text-[#9BB0C2] italic";

    return (
      <div
        className="group flex items-start justify-between gap-2 py-1 px-2 rounded-[4px] hover:bg-[#EAF3FA]/60 dark:hover:bg-[#13222F] text-[13px] font-mono"
        style={{ paddingLeft: `${depth * 18 + 8}px` }}
      >
        <div className="flex flex-wrap items-baseline gap-2 min-w-0">
          <span className="text-[#283D50] dark:text-[#EAF2F8] font-semibold">
            {nodeKey}:
          </span>
          <span className={`break-all ${valueColor}`}>{formattedValue}</span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <TypeBadge type={type} />
          <button
            type="button"
            onClick={handleCopyValue}
            title={`Copy value at ${path}`}
            aria-label={`Copy value for ${nodeKey}`}
            className="opacity-70 group-hover:opacity-100 focus-visible:opacity-100 p-1 rounded hover:bg-[#D3E8F7] dark:hover:bg-[#1E3346] text-[#687A89] dark:text-[#9BB0C2] cursor-pointer"
          >
            {copiedPath ? (
              <Check className="w-3 h-3 text-emerald-600" aria-hidden="true" />
            ) : (
              <Copy className="w-3 h-3" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    );
  }

  const displayedEntries = filteredEntries.slice(0, visibleLimit);
  const remainingCount = filteredEntries.length - displayedEntries.length;
  const countLabel =
    type === "array" ? `[${entries.length}]` : `{${entries.length}}`;

  return (
    <div>
      <div
        className="group flex items-center justify-between gap-2 py-1 px-2 rounded-[4px] hover:bg-[#EAF3FA]/70 dark:hover:bg-[#13222F] text-[13px] font-mono"
        style={{ paddingLeft: `${depth * 18 + 4}px` }}
      >
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={effectiveOpen}
          className="flex items-center gap-1.5 text-left min-w-0 flex-1 cursor-pointer text-[#283D50] dark:text-[#EAF2F8]"
        >
          {effectiveOpen ? (
            <ChevronDown className="w-3.5 h-3.5 text-[#527D9D] shrink-0" aria-hidden="true" />
          ) : (
            <ChevronRight className="w-3.5 h-3.5 text-[#527D9D] shrink-0" aria-hidden="true" />
          )}
          <span className="font-semibold truncate">{nodeKey}</span>
          <span className="text-xs text-[#687A89] dark:text-[#9BB0C2]">
            {countLabel}
          </span>
        </button>

        <div className="flex items-center gap-1.5 shrink-0">
          <TypeBadge type={type} />
          <button
            type="button"
            onClick={handleCopyValue}
            title={`Copy JSON at ${path}`}
            aria-label={`Copy subtree for ${nodeKey}`}
            className="opacity-70 group-hover:opacity-100 focus-visible:opacity-100 p-1 rounded hover:bg-[#D3E8F7] dark:hover:bg-[#1E3346] text-[#687A89] dark:text-[#9BB0C2] cursor-pointer"
          >
            {copiedPath ? (
              <Check className="w-3 h-3 text-emerald-600" aria-hidden="true" />
            ) : (
              <Copy className="w-3 h-3" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {effectiveOpen && (
        <div>
          {displayedEntries.length === 0 ? (
            <div
              className="py-1 text-xs font-mono text-[#687A89] dark:text-[#9BB0C2] italic"
              style={{ paddingLeft: `${(depth + 1) * 18 + 8}px` }}
            >
              {entries.length === 0 ? "(empty)" : "(no matching keys)"}
            </div>
          ) : (
            displayedEntries.map(([childKey, childVal]) => (
              <TreeNode
                key={`${path}.${childKey}`}
                nodeKey={type === "array" ? `[${childKey}]` : childKey}
                value={childVal}
                path={type === "array" ? `${path}[${childKey}]` : `${path}.${childKey}`}
                depth={depth + 1}
                defaultOpen={defaultOpen}
                searchQuery={searchQuery}
              />
            ))
          )}

          {remainingCount > 0 && (
            <button
              type="button"
              onClick={() => setVisibleLimit((prev) => prev + MAX_CHILDREN_BATCH)}
              className="my-1 text-xs font-mono font-semibold text-[#527D9D] dark:text-[#7DAAC9] hover:underline cursor-pointer"
              style={{ paddingLeft: `${(depth + 1) * 18 + 8}px` }}
            >
              Show {Math.min(remainingCount, MAX_CHILDREN_BATCH)} more items ({remainingCount} remaining)
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default function JsonTreeView({ data }: JsonTreeViewProps) {
  const [expandSignal, setExpandSignal] = useState(0);
  const [defaultOpen, setDefaultOpen] = useState<boolean | "auto">("auto");
  const [searchQuery, setSearchQuery] = useState("");

  const handleExpandAll = () => {
    setDefaultOpen(true);
    setExpandSignal((n) => n + 1);
  };

  const handleCollapseAll = () => {
    setDefaultOpen(false);
    setExpandSignal((n) => n + 1);
  };

  return (
    <div className="flex flex-col rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] overflow-hidden h-full">
      <div className="px-4 py-2.5 bg-[#EAF3FA] dark:bg-[#13222F] border-b border-[#DCE8F1] dark:border-[#24384A] flex flex-wrap items-center justify-between gap-2">
        <span className="font-heading text-xs uppercase tracking-[0.08em] font-bold text-[#283D50] dark:text-[#EAF2F8]">
          Interactive JSON Tree
        </span>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search
              className="w-3.5 h-3.5 text-[#687A89] dark:text-[#9BB0C2] absolute left-2.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter keys or values..."
              aria-label="Filter JSON tree keys or values"
              className="h-7 pl-7 pr-2.5 text-xs rounded-[4px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-[#283D50] dark:text-[#EAF2F8] placeholder:text-[#687A89]/60 focus:outline-none focus:ring-1 focus:ring-[#527D9D]"
            />
          </div>

          <button
            type="button"
            onClick={handleExpandAll}
            className="px-2.5 py-1 rounded-[4px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-[11px] font-heading font-semibold text-[#283D50] dark:text-[#EAF2F8] hover:border-[#A9CCE5] cursor-pointer"
          >
            Expand All
          </button>
          <button
            type="button"
            onClick={handleCollapseAll}
            className="px-2.5 py-1 rounded-[4px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-[11px] font-heading font-semibold text-[#283D50] dark:text-[#EAF2F8] hover:border-[#A9CCE5] cursor-pointer"
          >
            Collapse All
          </button>
        </div>
      </div>

      <div className="min-h-[300px] sm:min-h-[360px] max-h-[520px] overflow-auto p-3 bg-[#FFFFFF] dark:bg-[#15212C]">
        <TreeNode
          key={expandSignal}
          nodeKey="root"
          value={data}
          path="$"
          depth={0}
          defaultOpen={defaultOpen}
          searchQuery={searchQuery.trim()}
        />
      </div>
    </div>
  );
}
