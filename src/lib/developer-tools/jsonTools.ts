export interface JsonSyntaxErrorDetails {
  message: string;
  line: number | null;
  column: number | null;
  snippet: string | null;
}

export interface JsonStructureStats {
  rootType: "object" | "array" | "string" | "number" | "boolean" | "null";
  topLevelCount: number;
  totalNodes: number;
  maxDepth: number;
  bytes: number;
}

export type JsonParseResult =
  | { ok: true; value: unknown; stats: JsonStructureStats }
  | { ok: false; error: JsonSyntaxErrorDetails };

export type JsonIndentOption = 2 | 4 | "tab";

export type JsonTransformResult =
  | { ok: true; output: string; stats: JsonStructureStats; inputBytes: number; outputBytes: number }
  | { ok: false; error: JsonSyntaxErrorDetails };

function getUtf8ByteLength(text: string): number {
  if (typeof TextEncoder !== "undefined") {
    return new TextEncoder().encode(text).length;
  }
  return Buffer.byteLength(text, "utf8");
}

function positionToLineCol(text: string, pos: number): { line: number; column: number } {
  const safePos = Math.max(0, Math.min(pos, text.length));
  let line = 1;
  let lastNewlineIndex = -1;
  for (let i = 0; i < safePos; i++) {
    if (text.charCodeAt(i) === 10) {
      line += 1;
      lastNewlineIndex = i;
    }
  }
  return { line, column: safePos - lastNewlineIndex };
}

function buildErrorSnippet(text: string, lineNumber: number | null): string | null {
  if (!lineNumber || lineNumber < 1) return null;
  const lines = text.split(/\r\n|\r|\n/);
  const line = lines[lineNumber - 1];
  if (line === undefined) return null;
  const trimmed = line.length > 140 ? `${line.slice(0, 140)}...` : line;
  return trimmed;
}

function extractSyntaxError(err: unknown, input: string): JsonSyntaxErrorDetails {
  const rawMessage = err instanceof Error ? err.message : "Invalid JSON syntax.";

  // Match Firefox / SpiderMonkey "(line X column Y)" or V8 "(line X column Y)"
  const lineColMatch = rawMessage.match(/line\s+(\d+)\s+column\s+(\d+)/i);
  if (lineColMatch) {
    const line = Number(lineColMatch[1]);
    const column = Number(lineColMatch[2]);
    return {
      message: rawMessage,
      line,
      column,
      snippet: buildErrorSnippet(input, line),
    };
  }

  // Match V8 "at position N"
  const posMatch = rawMessage.match(/position\s+(\d+)/i);
  if (posMatch) {
    const pos = Number(posMatch[1]);
    const { line, column } = positionToLineCol(input, pos);
    return {
      message: rawMessage,
      line,
      column,
      snippet: buildErrorSnippet(input, line),
    };
  }

  return {
    message: rawMessage,
    line: null,
    column: null,
    snippet: null,
  };
}

export function getJsonValueType(
  value: unknown
): JsonStructureStats["rootType"] {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  const t = typeof value;
  if (t === "object") return "object";
  if (t === "string") return "string";
  if (t === "number") return "number";
  return "boolean";
}

/**
 * Computes structural summary iteratively so deeply nested JSON never overflows the call stack.
 */
export function inspectJsonStats(value: unknown, rawText: string): JsonStructureStats {
  const rootType = getJsonValueType(value);
  const topLevelCount =
    rootType === "array"
      ? (value as unknown[]).length
      : rootType === "object"
        ? Object.keys(value as Record<string, unknown>).length
        : 1;

  let totalNodes = 0;
  let maxDepth = 0;
  const stack: Array<{ val: unknown; depth: number }> = [{ val: value, depth: 1 }];

  while (stack.length > 0) {
    const current = stack.pop()!;
    totalNodes += 1;
    if (current.depth > maxDepth) {
      maxDepth = current.depth;
    }

    const v = current.val;
    if (Array.isArray(v)) {
      for (let i = v.length - 1; i >= 0; i--) {
        stack.push({ val: v[i], depth: current.depth + 1 });
      }
    } else if (v !== null && typeof v === "object") {
      const entries = Object.values(v as Record<string, unknown>);
      for (let i = entries.length - 1; i >= 0; i--) {
        stack.push({ val: entries[i], depth: current.depth + 1 });
      }
    }
  }

  return {
    rootType,
    topLevelCount,
    totalNodes,
    maxDepth,
    bytes: getUtf8ByteLength(rawText),
  };
}

export function parseJsonWithDetails(input: string): JsonParseResult {
  if (!input || input.trim().length === 0) {
    return {
      ok: false,
      error: {
        message: "Input is empty. Paste JSON text or load an example first.",
        line: 1,
        column: 1,
        snippet: null,
      },
    };
  }

  try {
    const parsed = JSON.parse(input);
    const stats = inspectJsonStats(parsed, input);
    return { ok: true, value: parsed, stats };
  } catch (err) {
    return { ok: false, error: extractSyntaxError(err, input) };
  }
}

export function formatJson(
  input: string,
  indent: JsonIndentOption = 2
): JsonTransformResult {
  const parsed = parseJsonWithDetails(input);
  if (!parsed.ok) return parsed;

  const space = indent === "tab" ? "\t" : indent;
  const output = JSON.stringify(parsed.value, null, space);
  return {
    ok: true,
    output,
    stats: parsed.stats,
    inputBytes: parsed.stats.bytes,
    outputBytes: getUtf8ByteLength(output),
  };
}

export function minifyJson(input: string): JsonTransformResult {
  const parsed = parseJsonWithDetails(input);
  if (!parsed.ok) return parsed;

  const output = JSON.stringify(parsed.value);
  return {
    ok: true,
    output,
    stats: parsed.stats,
    inputBytes: parsed.stats.bytes,
    outputBytes: getUtf8ByteLength(output),
  };
}

export function validateJson(input: string): JsonParseResult {
  return parseJsonWithDetails(input);
}

export function formatByteCount(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
