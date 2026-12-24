"use client";

import React, { useMemo, useState } from "react";
import { AlertTriangle, Check, Copy, RefreshCw, Search } from "lucide-react";
import CodePanel from "./CodePanel";
import ToolActionBar from "./ToolActionBar";
import StatusBanner, { ToolStatusState } from "./StatusBanner";
import {
  buildGitignoreContent,
  computeWebCryptoHashes,
  convertDateStringToUnix,
  convertUnixTimestamp,
  CRON_PRESETS,
  CronParts,
  evaluateCronParts,
  evaluateRegex,
  GIT_COMMANDS,
  GITIGNORE_TEMPLATES,
  HashAlgorithmName,
} from "@/lib/developer-tools/gitDevopsTools";

function InlineCopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      disabled={!text}
      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] hover:border-[#527D9D] text-xs font-heading font-semibold disabled:opacity-40 cursor-pointer"
    >
      {copied ? (
        <>
          <Check className="w-3 h-3 text-emerald-600" aria-hidden="true" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="w-3 h-3 text-[#527D9D]" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}

export function GitignoreGeneratorClient() {
  const [selectedIds, setSelectedIds] = useState<string[]>([
    "nextjs",
    "nodejs",
    "vscode",
    "macos",
    "windows",
  ]);

  const output = useMemo(() => buildGitignoreContent(selectedIds), [selectedIds]);

  const toggleId = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const groups: Array<"Framework" | "Language" | "Editor" | "OS"> = [
    "Framework",
    "Language",
    "Editor",
    "OS",
  ];

  return (
    <div className="space-y-4">
      <ToolActionBar
        primaryLabel="Select Common Stack"
        onPrimaryAction={() =>
          setSelectedIds(["react", "nextjs", "nodejs", "vscode", "macos", "windows"])
        }
        onLoadExample={() =>
          setSelectedIds(["nextjs", "nodejs", "python", "vscode", "macos", "windows", "linux"])
        }
        onClear={() => setSelectedIds([])}
        copyText={output}
        copyLabel="Copy .gitignore"
        downloadContent={output}
        downloadFilename=".gitignore"
        downloadMimeType="text/plain;charset=utf-8"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 p-4 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] space-y-4">
          {groups.map((group) => (
            <div key={group}>
              <h2 className="font-heading text-xs uppercase tracking-[0.08em] font-bold text-[#527D9D] dark:text-[#7DAAC9] mb-2">
                {group}
              </h2>
              <div className="flex flex-wrap gap-2">
                {GITIGNORE_TEMPLATES.filter((t) => t.category === group).map((tpl) => {
                  const checked = selectedIds.includes(tpl.id);
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => toggleId(tpl.id)}
                      aria-pressed={checked}
                      className={`px-3 py-1.5 rounded-[6px] border text-xs font-heading font-semibold transition-colors cursor-pointer ${
                        checked
                          ? "border-[#527D9D] bg-[#283D50] dark:bg-[#527D9D] text-white"
                          : "border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] hover:border-[#A9CCE5]"
                      }`}
                    >
                      {tpl.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-7">
          <CodePanel
            id="gitignore-output"
            label="Generated .gitignore"
            value={output}
            readOnly
            placeholder="Select one or more templates on the left to generate a combined .gitignore file..."
          />
        </div>
      </div>
    </div>
  );
}

const GIT_CATEGORIES = [
  "All",
  "Initialization",
  "Cloning",
  "Branching",
  "Commits",
  "Merging",
  "Remotes",
  "Undoing Changes",
  "Troubleshooting",
] as const;

export function GitCommandExplorerClient() {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GIT_COMMANDS.filter((cmd) => {
      const catMatch = category === "All" || cmd.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        cmd.command.toLowerCase().includes(q) ||
        cmd.description.toLowerCase().includes(q) ||
        cmd.example.toLowerCase().includes(q) ||
        cmd.category.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  return (
    <div className="space-y-5">
      <div className="p-4 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] space-y-3">
        <div className="relative max-w-md">
          <Search
            className="w-4 h-4 text-[#527D9D] absolute left-3 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Git commands (e.g., revert, branch, reflog)..."
            aria-label="Search Git commands"
            className="w-full h-10 pl-9 pr-3 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-sm"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {GIT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1 rounded-[5px] border text-xs font-heading font-semibold cursor-pointer ${
                category === cat
                  ? "border-[#527D9D] bg-[#283D50] dark:bg-[#527D9D] text-white"
                  : "border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="p-5 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] flex flex-col justify-between gap-3"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-mono text-sm font-bold text-[#283D50] dark:text-[#EAF2F8]">
                  {item.command}
                </span>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#E5F1FA] dark:bg-[#172837] text-[#527D9D] dark:text-[#7DAAC9] font-semibold">
                  {item.category}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#687A89] dark:text-[#9BB0C2] leading-relaxed mb-3">
                {item.description}
              </p>
              <div className="space-y-1.5 text-xs font-mono">
                <div className="px-3 py-2 rounded bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] flex items-center justify-between gap-2">
                  <span className="truncate">{item.syntax}</span>
                  <InlineCopyButton text={item.syntax} label="Syntax" />
                </div>
                <div className="px-3 py-2 rounded bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] flex items-center justify-between gap-2">
                  <span className="truncate text-[#527D9D] dark:text-[#7DAAC9]">
                    {item.example}
                  </span>
                  <InlineCopyButton text={item.example} label="Example" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CronGeneratorClient() {
  const [parts, setParts] = useState<CronParts>(CRON_PRESETS[3].parts);
  const result = evaluateCronParts(parts);

  return (
    <div className="space-y-5">
      <div className="p-3.5 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] flex flex-wrap items-center gap-2">
        <span className="font-heading text-xs uppercase tracking-[0.08em] font-bold text-[#527D9D] dark:text-[#7DAAC9] mr-1">
          Presets:
        </span>
        {CRON_PRESETS.map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => setParts(preset.parts)}
            className="px-2.5 py-1 rounded-[5px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] hover:border-[#527D9D] text-xs font-heading font-semibold cursor-pointer"
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {[
          { id: "cron-min", label: "Minute (0–59)", key: "minute" as const },
          { id: "cron-hr", label: "Hour (0–23)", key: "hour" as const },
          { id: "cron-dom", label: "Day of Month (1–31)", key: "dayOfMonth" as const },
          { id: "cron-mon", label: "Month (1–12)", key: "month" as const },
          { id: "cron-dow", label: "Weekday (0–7)", key: "dayOfWeek" as const },
        ].map((field) => (
          <div
            key={field.id}
            className="p-3.5 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821]"
          >
            <label htmlFor={field.id} className="block text-[11px] font-heading font-bold mb-1.5">
              {field.label}
            </label>
            <input
              id={field.id}
              type="text"
              value={parts[field.key]}
              onChange={(e) => setParts((p) => ({ ...p, [field.key]: e.target.value }))}
              className="w-full h-9 px-3 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] font-mono text-sm text-center"
            />
          </div>
        ))}
      </div>

      {result.valid ? (
        <div className="p-5 rounded-[8px] border border-[#A9CCE5] dark:border-[#3E6482] bg-[#EAF3FA] dark:bg-[#13222F] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="font-mono text-xl sm:text-2xl font-bold text-[#283D50] dark:text-[#EAF2F8]">
              {result.expression}
            </div>
            <p className="text-sm text-[#283D50]/90 dark:text-[#EAF2F8]/90">
              {result.description}
            </p>
          </div>
          <InlineCopyButton text={result.expression} label="Copy Expression" />
        </div>
      ) : (
        <StatusBanner
          status={{ tone: "error", title: "Invalid cron field", detail: result.error }}
        />
      )}

      <div className="p-4 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] text-xs text-[#687A89] dark:text-[#9BB0C2] leading-relaxed">
        <strong>Standard Cron Limitations &amp; Timezones:</strong> Standard 5-field POSIX cron runs at 1-minute resolution without seconds and omits timezone data inside the expression itself. Cloud schedulers (GitHub Actions, Vercel Cron) typically evaluate in <strong>UTC</strong>, while local Linux servers use the host timezone.
      </div>
    </div>
  );
}

export function UnixTimestampClient({ exampleInput }: { exampleInput: string }) {
  const [tsInput, setTsInput] = useState(exampleInput || "1766572800");
  const [unit, setUnit] = useState<"auto" | "seconds" | "milliseconds">("auto");
  const [dateInput, setDateInput] = useState("2026-12-24T12:00:00Z");

  const tsResult = convertUnixTimestamp(tsInput, unit);
  const dateResult = convertDateStringToUnix(dateInput);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="p-5 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-heading text-sm uppercase tracking-[0.08em] font-bold">
            Timestamp &rarr; Readable Date
          </h2>
          <button
            type="button"
            onClick={() => setTsInput(String(Math.floor(Date.now() / 1000)))}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-xs font-heading font-semibold cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" aria-hidden="true" />
            <span>Use Current Time</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          <input
            type="text"
            aria-label="Unix timestamp input"
            value={tsInput}
            onChange={(e) => setTsInput(e.target.value)}
            placeholder="e.g. 1766572800"
            className="flex-1 min-w-[160px] h-10 px-3 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] font-mono text-sm"
          />
          <select
            aria-label="Timestamp unit"
            value={unit}
            onChange={(e) => setUnit(e.target.value as "auto" | "seconds" | "milliseconds")}
            className="h-10 px-2.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-xs font-heading"
          >
            <option value="auto">Auto-detect</option>
            <option value="seconds">Seconds</option>
            <option value="milliseconds">Milliseconds</option>
          </select>
        </div>

        {tsResult.ok ? (
          <dl className="space-y-2.5 text-xs font-mono">
            {[
              { label: "UTC ISO 8601", val: tsResult.utcIso },
              { label: "UTC Date", val: tsResult.utcReadable },
              { label: "Local Time", val: tsResult.localReadable },
              { label: "Seconds", val: String(tsResult.seconds) },
              { label: "Milliseconds", val: String(tsResult.milliseconds) },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-2 px-3 py-2 rounded bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A]"
              >
                <dt className="text-[#687A89] dark:text-[#9BB0C2] shrink-0">{row.label}</dt>
                <dd className="flex items-center gap-2 min-w-0">
                  <span className="truncate font-semibold">{row.val}</span>
                  <InlineCopyButton text={row.val} />
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <StatusBanner status={{ tone: "error", title: "Invalid timestamp", detail: tsResult.message }} />
        )}
      </div>

      <div className="p-5 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] space-y-4">
        <h2 className="font-heading text-sm uppercase tracking-[0.08em] font-bold">
          Date / ISO String &rarr; Unix Timestamp
        </h2>

        <input
          type="text"
          aria-label="ISO or date string"
          value={dateInput}
          onChange={(e) => setDateInput(e.target.value)}
          placeholder="2026-12-24T12:00:00Z"
          className="w-full h-10 px-3 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] font-mono text-sm"
        />

        {dateResult.ok ? (
          <dl className="space-y-2.5 text-xs font-mono">
            {[
              { label: "Unix Seconds", val: String(dateResult.seconds) },
              { label: "Unix Milliseconds", val: String(dateResult.milliseconds) },
              { label: "Normalized UTC ISO", val: dateResult.utcIso },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-2 px-3 py-2 rounded bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A]"
              >
                <dt className="text-[#687A89] dark:text-[#9BB0C2] shrink-0">{row.label}</dt>
                <dd className="flex items-center gap-2 min-w-0">
                  <span className="truncate font-semibold">{row.val}</span>
                  <InlineCopyButton text={row.val} />
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <StatusBanner status={{ tone: "error", title: "Invalid date", detail: dateResult.message }} />
        )}
      </div>
    </div>
  );
}

const REGEX_PRESETS = [
  { label: "Emails", pattern: "([a-zA-Z0-9._%+-]+)@([a-zA-Z0-9.-]+\\.[a-zA-Z]{2,})", flags: "g" },
  { label: "ISO Dates", pattern: "(\\d{4})-(\\d{2})-(\\d{2})", flags: "g" },
  { label: "Order IDs", pattern: "#ORD-(\\d+)", flags: "gi" },
];

export function RegexTesterClient({ exampleInput }: { exampleInput: string }) {
  const [pattern, setPattern] = useState(REGEX_PRESETS[0].pattern);
  const [flags, setFlags] = useState("g");
  const [sampleText, setSampleText] = useState(exampleInput);

  const toggleFlag = (f: string) => {
    setFlags((prev) => (prev.includes(f) ? prev.replace(f, "") : prev + f));
  };

  const result = useMemo(
    () => evaluateRegex(pattern, flags, sampleText),
    [pattern, flags, sampleText]
  );

  const highlightedNodes = useMemo(() => {
    if (!result.ok || result.matches.length === 0) return sampleText;
    const nodes: React.ReactNode[] = [];
    let cursor = 0;
    result.matches.forEach((m, idx) => {
      if (m.index > cursor) {
        nodes.push(sampleText.slice(cursor, m.index));
      }
      nodes.push(
        <mark
          key={idx}
          className="px-0.5 rounded bg-[#D3E8F7] dark:bg-[#1E3346] text-[#283D50] dark:text-[#EAF2F8] font-semibold"
        >
          {m.match || "(empty)"}
        </mark>
      );
      cursor = Math.max(cursor, m.endIndex);
    });
    if (cursor < sampleText.length) {
      nodes.push(sampleText.slice(cursor));
    }
    return nodes;
  }, [result, sampleText]);

  return (
    <div className="space-y-4">
      <div className="p-4 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-heading text-xs uppercase tracking-[0.08em] font-bold text-[#527D9D] dark:text-[#7DAAC9]">
            Examples:
          </span>
          {REGEX_PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                setPattern(p.pattern);
                setFlags(p.flags);
                setSampleText(exampleInput);
              }}
              className="px-2.5 py-1 rounded border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] text-xs font-heading font-semibold cursor-pointer"
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 flex items-center rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C] px-3">
            <span className="font-mono text-sm text-[#687A89]">/</span>
            <input
              type="text"
              aria-label="Regular expression pattern"
              value={pattern}
              onChange={(e) => setPattern(e.target.value)}
              className="flex-1 h-10 px-1.5 font-mono text-sm bg-transparent focus:outline-none"
            />
            <span className="font-mono text-sm text-[#687A89]">/{flags}</span>
          </div>

          <div className="flex items-center gap-1.5">
            {["g", "i", "m", "s", "u"].map((flag) => (
              <button
                key={flag}
                type="button"
                onClick={() => toggleFlag(flag)}
                aria-pressed={flags.includes(flag)}
                className={`w-9 h-10 rounded-[6px] border font-mono text-xs font-bold cursor-pointer ${
                  flags.includes(flag)
                    ? "border-[#527D9D] bg-[#283D50] dark:bg-[#527D9D] text-white"
                    : "border-[#DCE8F1] dark:border-[#24384A] bg-[#FFFFFF] dark:bg-[#15212C]"
                }`}
              >
                {flag}
              </button>
            ))}
            <InlineCopyButton text={`/${pattern}/${flags}`} />
          </div>
        </div>
      </div>

      {!result.ok ? (
        <StatusBanner status={{ tone: "error", title: "Regex syntax error", detail: result.message }} />
      ) : (
        <StatusBanner
          status={{
            tone: "success",
            title: `${result.matches.length} match${result.matches.length === 1 ? "" : "es"} found`,
            detail: `Active flags: ${flags || "none"}.`,
          }}
        />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <CodePanel
          id="regex-sample-text"
          label="Test String"
          value={sampleText}
          onChange={setSampleText}
          rows={10}
        />

        <div className="space-y-4">
          <div className="rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] overflow-hidden">
            <div className="px-4 py-2.5 bg-[#EAF3FA] dark:bg-[#13222F] border-b border-[#DCE8F1] dark:border-[#24384A] font-heading text-xs uppercase tracking-[0.08em] font-bold">
              Match Highlights
            </div>
            <div className="p-4 bg-[#FFFFFF] dark:bg-[#15212C] font-mono text-xs sm:text-[13px] whitespace-pre-wrap leading-relaxed min-h-[140px]">
              {highlightedNodes}
            </div>
          </div>

          {result.ok && result.matches.length > 0 && (
            <div className="rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] p-4 max-h-56 overflow-y-auto space-y-2 text-xs font-mono">
              <div className="font-heading text-xs uppercase tracking-[0.08em] font-bold">
                Matches &amp; Capture Groups
              </div>
              {result.matches.map((m, idx) => (
                <div
                  key={idx}
                  className="p-2 rounded bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A]"
                >
                  <div>
                    <strong>#{idx + 1}</strong> [{m.index}..{m.endIndex}]:{" "}
                    <span className="text-[#527D9D] dark:text-[#7DAAC9]">{m.match}</span>
                  </div>
                  {m.groups.length > 0 && (
                    <div className="mt-1 text-[11px] text-[#687A89] dark:text-[#9BB0C2]">
                      Groups: {m.groups.map((g, gi) => `$${gi + 1}="${g}"`).join(", ")}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function HashGeneratorClient({
  exampleInput,
  placeholder,
}: {
  exampleInput: string;
  placeholder: string;
}) {
  const [input, setInput] = useState("");
  const [hashes, setHashes] = useState<Record<HashAlgorithmName, string> | null>(null);
  const [status, setStatus] = useState<ToolStatusState>({
    tone: "idle",
    title: "Ready.",
    detail: "Uses browser Web Crypto (crypto.subtle.digest) locally for SHA-1, SHA-256, and SHA-512.",
  });

  const runHash = async (text: string) => {
    if (!text) {
      setHashes(null);
      setStatus({ tone: "error", title: "Empty input", detail: "Enter text to compute hashes." });
      return;
    }
    try {
      const digests = await computeWebCryptoHashes(text);
      setHashes(digests);
      setStatus({
        tone: "success",
        title: "Digests computed locally",
        detail: "Generated SHA-1, SHA-256, and SHA-512 one-way hexadecimal hashes.",
      });
    } catch (err) {
      setStatus({
        tone: "error",
        title: "Hashing unavailable",
        detail: err instanceof Error ? err.message : "Web Crypto error.",
      });
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-2.5 p-3.5 rounded-[6px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#EAF3FA] dark:bg-[#13222F] text-xs text-[#283D50] dark:text-[#EAF2F8]">
        <AlertTriangle className="w-4 h-4 text-[#527D9D] shrink-0 mt-0.5" aria-hidden="true" />
        <span>
          Hashes are <strong>one-way digests</strong> for integrity checksums, not reversible encryption. MD5 is omitted because Web Crypto intentionally omits legacy algorithms; do not use raw SHA hashes directly for password storage.
        </span>
      </div>

      <ToolActionBar
        primaryLabel="Compute Hashes"
        onPrimaryAction={() => void runHash(input)}
        onLoadExample={() => {
          setInput(exampleInput);
          void runHash(exampleInput);
        }}
        onClear={() => {
          setInput("");
          setHashes(null);
          setStatus({ tone: "idle", title: "Cleared." });
        }}
      />

      <StatusBanner status={status} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5">
          <CodePanel
            id="hash-input"
            label="UTF-8 Input Text"
            value={input}
            onChange={setInput}
            placeholder={placeholder}
            rows={8}
          />
        </div>

        <div className="lg:col-span-7 space-y-3">
          {(["SHA-256", "SHA-512", "SHA-1"] as HashAlgorithmName[]).map((alg) => (
            <div
              key={alg}
              className="p-4 rounded-[8px] border border-[#DCE8F1] dark:border-[#24384A] bg-[#F4F9FD] dark:bg-[#0F1821] space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="font-heading text-xs uppercase tracking-[0.08em] font-bold text-[#527D9D] dark:text-[#7DAAC9]">
                  {alg}
                </span>
                <InlineCopyButton text={hashes?.[alg] || ""} label={`Copy ${alg}`} />
              </div>
              <div className="p-2.5 rounded bg-[#FFFFFF] dark:bg-[#15212C] border border-[#DCE8F1] dark:border-[#24384A] font-mono text-xs break-all min-h-[38px] text-[#283D50] dark:text-[#EAF2F8]">
                {hashes ? hashes[alg] : "Click Compute Hashes to generate digest..."}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
