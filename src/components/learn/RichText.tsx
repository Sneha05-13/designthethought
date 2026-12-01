import React from "react";
import Link from "next/link";

/**
 * Safely parses inline Markdown inside prose, tables, summaries, FAQs, and callouts:
 * - Backtick inline code (`code`) — preserved literally without parsing inner markers
 * - Markdown links ([text](url))
 * - Bold (**text**)
 * - Italic (*text*) — ignores spaced math operators like `a * b`
 * - Escaped symbols (\*, \`, \#)
 */
export function renderInlineFormatting(text: string, keyPrefix = "rt"): React.ReactNode {
  if (!text) return null;

  // Match in order:
  // 1. Inline code: `...`
  // 2. Links: [label](url)
  // 3. Bold: **...**
  // 4. Italic: *...* (must not start or end adjacent to space, so `a * b` stays intact)
  // 5. Escaped markdown symbols: \*, \`, \#
  const tokenRegex =
    /(`[^`]+`|\[[^\]]+\]\([^)]+\)|\*\*(?:(?!\*\*).)+\*\*|\*(?!\s)(?:[^*\n]*?[^\s*])\*|\\[*`#])/g;

  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let matchIndex = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    const key = `${keyPrefix}-${matchIndex++}`;

    if (token.startsWith("\\") && token.length === 2) {
      nodes.push(token[1]);
    } else if (token.startsWith("`") && token.endsWith("`") && token.length > 2) {
      nodes.push(
        <code
          key={key}
          className="px-1.5 py-0.5 mx-0.5 rounded bg-neutral-100 dark:bg-neutral-800/90 text-neutral-900 dark:text-neutral-100 font-mono text-[0.875em] border border-neutral-200/70 dark:border-neutral-700/70 break-words"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith("[") && token.includes("](") && token.endsWith(")")) {
      const splitIdx = token.indexOf("](");
      const label = token.slice(1, splitIdx);
      const href = token.slice(splitIdx + 2, -1);
      const isInternal = href.startsWith("/");

      if (isInternal) {
        nodes.push(
          <Link
            key={key}
            href={href}
            className="text-blue-600 dark:text-blue-400 font-medium underline decoration-blue-300 dark:decoration-blue-700 underline-offset-2 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
          >
            {renderInlineFormatting(label, `${key}-l`)}
          </Link>
        );
      } else {
        nodes.push(
          <a
            key={key}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 dark:text-blue-400 font-medium underline decoration-blue-300 dark:decoration-blue-700 underline-offset-2 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
          >
            {renderInlineFormatting(label, `${key}-l`)}
          </a>
        );
      }
    } else if (token.startsWith("**") && token.endsWith("**") && token.length > 4) {
      nodes.push(
        <strong key={key} className="font-semibold text-neutral-950 dark:text-white">
          {renderInlineFormatting(token.slice(2, -2), `${key}-b`)}
        </strong>
      );
    } else if (token.startsWith("*") && token.endsWith("*") && token.length > 2) {
      nodes.push(
        <em key={key} className="italic text-neutral-900 dark:text-neutral-100">
          {renderInlineFormatting(token.slice(1, -1), `${key}-i`)}
        </em>
      );
    } else {
      nodes.push(token);
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes.length === 1 ? nodes[0] : nodes;
}

type ParsedBlock =
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "heading"; level: 3 | 4; text: string }
  | { type: "quote"; text: string }
  | { type: "code"; language: string; code: string }
  | { type: "paragraph"; text: string };

interface RichContentBlocksProps {
  blocks: string[];
}

/**
 * Renders structured Learn content arrays into proper semantic HTML elements:
 * headings, unordered lists (`•`, `-`, `* `), ordered lists (`1. `), quotes (`> `),
 * fenced code blocks, and rich paragraphs.
 */
export function RichContentBlocks({ blocks }: RichContentBlocksProps) {
  const expandedLines: string[] = [];

  for (const block of blocks) {
    // Support multiline fenced code blocks cleanly if included directly
    if (block.trim().startsWith("```") && block.trim().endsWith("```")) {
      expandedLines.push(block.trim());
    } else {
      expandedLines.push(block);
    }
  }

  const parsed: ParsedBlock[] = [];

  for (const raw of expandedLines) {
    const trimmed = raw.trim();
    if (!trimmed) continue;

    if (trimmed.startsWith("```") && trimmed.endsWith("```")) {
      const lines = trimmed.split(/\r?\n/);
      const lang = lines[0].slice(3).trim() || "text";
      const code = lines.slice(1, -1).join("\n");
      parsed.push({ type: "code", language: lang, code });
      continue;
    }

    const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length >= 4 ? 4 : 3;
      parsed.push({ type: "heading", level, text: headingMatch[2] });
      continue;
    }

    if (trimmed.startsWith("> ")) {
      parsed.push({ type: "quote", text: trimmed.slice(2).trim() });
      continue;
    }

    const isBullet =
      trimmed.startsWith("• ") || trimmed.startsWith("- ") || trimmed.startsWith("* ");
    if (isBullet) {
      const itemText = trimmed.slice(2).trim();
      const last = parsed[parsed.length - 1];
      if (last && last.type === "ul") {
        last.items.push(itemText);
      } else {
        parsed.push({ type: "ul", items: [itemText] });
      }
      continue;
    }

    const orderedMatch = trimmed.match(/^\d+\.\s+(.+)$/);
    if (orderedMatch) {
      const itemText = orderedMatch[1].trim();
      const last = parsed[parsed.length - 1];
      if (last && last.type === "ol") {
        last.items.push(itemText);
      } else {
        parsed.push({ type: "ol", items: [itemText] });
      }
      continue;
    }

    parsed.push({ type: "paragraph", text: trimmed });
  }

  return (
    <div className="space-y-4 text-base sm:text-[17px] text-neutral-700 dark:text-neutral-300 leading-[1.75] font-normal">
      {parsed.map((entry, idx) => {
        if (entry.type === "heading") {
          return entry.level === 4 ? (
            <h4
              key={idx}
              className="font-serif text-lg sm:text-xl font-bold text-neutral-950 dark:text-white pt-2"
            >
              {renderInlineFormatting(entry.text, `h-${idx}`)}
            </h4>
          ) : (
            <h3
              key={idx}
              className="font-serif text-xl sm:text-2xl font-bold text-neutral-950 dark:text-white pt-3"
            >
              {renderInlineFormatting(entry.text, `h-${idx}`)}
            </h3>
          );
        }

        if (entry.type === "quote") {
          return (
            <blockquote
              key={idx}
              className="pl-4 py-1 border-l-2 border-neutral-300 dark:border-neutral-700 italic text-neutral-600 dark:text-neutral-400"
            >
              {renderInlineFormatting(entry.text, `q-${idx}`)}
            </blockquote>
          );
        }

        if (entry.type === "code") {
          return (
            <pre
              key={idx}
              className="my-4 p-4 overflow-x-auto bg-neutral-950 text-neutral-100 border border-neutral-800 text-xs sm:text-sm font-mono leading-relaxed"
            >
              <code>{entry.code}</code>
            </pre>
          );
        }

        if (entry.type === "ul") {
          return (
            <ul key={idx} className="space-y-2.5 pl-1 my-4">
              {entry.items.map((item, liIdx) => (
                <li key={liIdx} className="flex items-start gap-3">
                  <span className="text-blue-600 dark:text-blue-400 font-mono text-sm mt-1 select-none">
                    •
                  </span>
                  <span className="flex-1">{renderInlineFormatting(item, `ul-${idx}-${liIdx}`)}</span>
                </li>
              ))}
            </ul>
          );
        }

        if (entry.type === "ol") {
          return (
            <ol key={idx} className="space-y-2.5 pl-1 my-4">
              {entry.items.map((item, liIdx) => (
                <li key={liIdx} className="flex items-start gap-3">
                  <span className="font-mono text-xs font-bold text-blue-600 dark:text-blue-400 mt-1.5 min-w-[1.25rem] select-none">
                    {liIdx + 1}.
                  </span>
                  <span className="flex-1">{renderInlineFormatting(item, `ol-${idx}-${liIdx}`)}</span>
                </li>
              ))}
            </ol>
          );
        }

        return <p key={idx}>{renderInlineFormatting(entry.text, `p-${idx}`)}</p>;
      })}
    </div>
  );
}
