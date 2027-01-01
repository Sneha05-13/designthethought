import React from "react";
import { RichContentBlocks, renderInlineFormatting } from "@/components/learn/RichText";
import type { ChapterSection } from "@/data/learn/types";

interface ChapterSectionContentProps {
  section: ChapterSection;
}

/**
 * Shared renderer for a single Learn chapter section (rich prose, ASCII/monospace diagram,
 * comparison table, syntax-highlighted code snippet, callout, and review takeaways).
 */
export default function ChapterSectionContent({ section }: ChapterSectionContentProps) {
  return (
    <>
      <RichContentBlocks blocks={section.content} />

      {section.diagram && (
        <figure className="my-8 border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900 overflow-hidden">
          {section.diagram.title && (
            <div className="px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs font-mono font-medium uppercase tracking-wider text-slate-600 dark:text-slate-400">
              {section.diagram.title}
            </div>
          )}
          <pre className="p-4 sm:p-5 overflow-x-auto text-xs sm:text-sm font-mono leading-relaxed text-slate-900 dark:text-slate-100">
            {section.diagram.content}
          </pre>
          {section.diagram.caption && (
            <figcaption className="px-4 py-2 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
              {renderInlineFormatting(section.diagram.caption)}
            </figcaption>
          )}
        </figure>
      )}

      {section.table && (
        <div className="my-8 overflow-x-auto border border-slate-200 dark:border-slate-800">
          {section.table.title && (
            <div className="px-4 py-3 bg-blue-50/60 dark:bg-blue-950/60 border-b border-slate-200 dark:border-slate-800 font-heading font-medium text-sm text-slate-900 dark:text-slate-100">
              {renderInlineFormatting(section.table.title)}
            </div>
          )}
          <table className="min-w-full divide-y divide-slate-200/80 dark:divide-slate-800 text-left text-xs sm:text-sm">
            <thead className="bg-blue-50/40 dark:bg-blue-950/60/60 font-heading text-xs uppercase tracking-wider text-slate-600 dark:text-slate-400">
              <tr>
                {section.table.headers.map((h, i) => (
                  <th key={i} className="px-4 py-3 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800 bg-white dark:bg-slate-900">
              {section.table.rows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-slate-50/70 dark:hover:bg-slate-950/50 transition-colors">
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className="px-4 py-3 text-slate-700 dark:text-slate-300 align-top leading-relaxed"
                    >
                      {renderInlineFormatting(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {section.codeSnippet && (
        <div className="my-8 border border-slate-200 dark:border-slate-800 overflow-hidden bg-[#2563EB] text-neutral-100">
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 border-b border-slate-800 bg-neutral-900 text-2xs font-mono text-neutral-400">
            <span>{section.codeSnippet.language.toUpperCase()}</span>
            {section.codeSnippet.caption && (
              <span>{renderInlineFormatting(section.codeSnippet.caption)}</span>
            )}
          </div>
          <pre className="p-4 sm:p-5 overflow-x-auto text-xs sm:text-sm font-mono leading-relaxed">
            <code>{section.codeSnippet.code}</code>
          </pre>
        </div>
      )}

      {section.callout && (
        <div className="my-8 p-5 border-l-2 border-[#2563EB] bg-blue-50/60 dark:bg-slate-900">
          <span className="text-xs font-heading uppercase tracking-[0.08em] font-medium text-[#2563EB] block mb-1">
            {renderInlineFormatting(section.callout.title)}
          </span>
          <p className="text-sm text-slate-900 dark:text-slate-100 leading-relaxed font-sans">
            {renderInlineFormatting(section.callout.text)}
          </p>
        </div>
      )}

      {section.keyTakeaways && section.keyTakeaways.length > 0 && (
        <div className="my-8 p-5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <span className="text-xs font-heading uppercase tracking-[0.08em] font-medium text-slate-600 dark:text-slate-400 block mb-3">
            Quick Review Notes
          </span>
          <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            {section.keyTakeaways.map((item, kIdx) => (
              <li key={kIdx} className="flex items-start gap-2.5">
                <span className="text-[#2563EB] text-xs mt-1">•</span>
                <span>{renderInlineFormatting(item)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
