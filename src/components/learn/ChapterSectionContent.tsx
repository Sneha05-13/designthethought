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
        <figure className="my-8 border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#15212C] overflow-hidden">
          {section.diagram.title && (
            <div className="px-4 py-2.5 border-b border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#0F1821] text-xs font-mono font-medium uppercase tracking-wider text-[#687A89] dark:text-[#9BB0C2]">
              {section.diagram.title}
            </div>
          )}
          <pre className="p-4 sm:p-5 overflow-x-auto text-xs sm:text-sm font-mono leading-relaxed text-[#283D50] dark:text-[#EAF2F8]">
            {section.diagram.content}
          </pre>
          {section.diagram.caption && (
            <figcaption className="px-4 py-2 border-t border-[#DCE8F1] dark:border-[#24384A] text-xs text-[#687A89] dark:text-[#9BB0C2]">
              {renderInlineFormatting(section.diagram.caption)}
            </figcaption>
          )}
        </figure>
      )}

      {section.table && (
        <div className="my-8 overflow-x-auto border border-[#DCE8F1] dark:border-[#24384A]">
          {section.table.title && (
            <div className="px-4 py-3 bg-[#E5F1FA]/60 dark:bg-[#172837] border-b border-[#DCE8F1] dark:border-[#24384A] font-heading font-medium text-sm text-[#283D50] dark:text-[#EAF2F8]">
              {renderInlineFormatting(section.table.title)}
            </div>
          )}
          <table className="min-w-full divide-y divide-[#DCE8F1] dark:divide-[#24384A] text-left text-xs sm:text-sm">
            <thead className="bg-[#E5F1FA]/40 dark:bg-[#172837]/60 font-heading text-xs uppercase tracking-wider text-[#687A89] dark:text-[#9BB0C2]">
              <tr>
                {section.table.headers.map((h, i) => (
                  <th key={i} className="px-4 py-3 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCE8F1] dark:divide-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C]">
              {section.table.rows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-[#F4F9FD] dark:hover:bg-[#0F1821]/50 transition-colors">
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className="px-4 py-3 text-[#283D50]/90 dark:text-[#EAF2F8]/90 align-top leading-relaxed"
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
        <div className="my-8 border border-[#DCE8F1] dark:border-[#24384A] overflow-hidden bg-[#283D50] text-neutral-100">
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 border-b border-[#24384A] bg-neutral-900 text-2xs font-mono text-neutral-400">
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
        <div className="my-8 p-5 border-l-2 border-[#527D9D] bg-[#E5F1FA]/60 dark:bg-[#15212C]">
          <span className="text-xs font-heading uppercase tracking-[0.08em] font-medium text-[#527D9D] block mb-1">
            {renderInlineFormatting(section.callout.title)}
          </span>
          <p className="text-sm text-[#283D50] dark:text-[#EAF2F8] leading-relaxed font-sans">
            {renderInlineFormatting(section.callout.text)}
          </p>
        </div>
      )}

      {section.keyTakeaways && section.keyTakeaways.length > 0 && (
        <div className="my-8 p-5 border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C]">
          <span className="text-xs font-heading uppercase tracking-[0.08em] font-medium text-[#687A89] dark:text-[#9BB0C2] block mb-3">
            Quick Review Notes
          </span>
          <ul className="space-y-2 text-sm text-[#283D50]/90 dark:text-[#EAF2F8]/90">
            {section.keyTakeaways.map((item, kIdx) => (
              <li key={kIdx} className="flex items-start gap-2.5">
                <span className="text-[#527D9D] text-xs mt-1">•</span>
                <span>{renderInlineFormatting(item)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
