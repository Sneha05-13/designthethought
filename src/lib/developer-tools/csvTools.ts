import { parseJsonWithDetails } from "./jsonTools";

export type CsvDelimiter = "," | ";" | "\t";
export type NestedStrategy = "flatten" | "json-string";

export interface JsonToCsvOptions {
  delimiter?: CsvDelimiter;
  includeHeader?: boolean;
  nestedStrategy?: NestedStrategy;
}

export type JsonToCsvResult =
  | {
      ok: true;
      csv: string;
      rowCount: number;
      columnCount: number;
      headers: string[];
    }
  | {
      ok: false;
      message: string;
      line?: number | null;
      column?: number | null;
      snippet?: string | null;
    };

export interface CsvToJsonOptions {
  delimiter?: CsvDelimiter | "auto";
  inferTypes?: boolean;
}

export type CsvToJsonResult =
  | {
      ok: true;
      json: string;
      rowCount: number;
      columnCount: number;
      headers: string[];
      detectedDelimiter: CsvDelimiter;
    }
  | {
      ok: false;
      message: string;
      line?: number | null;
    };

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

/**
 * Flattens nested plain objects using dot-notation keys.
 * Arrays and primitive values are preserved as leaf cell values.
 */
function flattenRecord(
  record: Record<string, unknown>,
  nestedStrategy: NestedStrategy,
  prefix = "",
  target: Record<string, unknown> = {}
): Record<string, unknown> {
  const keys = Object.keys(record);
  if (keys.length === 0 && prefix) {
    target[prefix] = "{}";
    return target;
  }

  for (const key of keys) {
    const colName = prefix ? `${prefix}.${key}` : key;
    const val = record[key];

    if (nestedStrategy === "flatten" && isPlainObject(val)) {
      flattenRecord(val, nestedStrategy, colName, target);
    } else {
      target[colName] = val;
    }
  }
  return target;
}

function serializeCellValue(value: unknown): string {
  if (value === null || value === undefined) return "";
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }
  return JSON.stringify(value);
}

function escapeCsvCell(raw: string, delimiter: CsvDelimiter): string {
  const needsQuotes =
    raw.includes(delimiter) ||
    raw.includes('"') ||
    raw.includes("\n") ||
    raw.includes("\r");

  if (!needsQuotes) return raw;
  return `"${raw.replace(/"/g, '""')}"`;
}

export function jsonToCsv(
  input: string,
  options: JsonToCsvOptions = {}
): JsonToCsvResult {
  const {
    delimiter = ",",
    includeHeader = true,
    nestedStrategy = "flatten",
  } = options;

  const parsed = parseJsonWithDetails(input);
  if (!parsed.ok) {
    return {
      ok: false,
      message: parsed.error.message,
      line: parsed.error.line,
      column: parsed.error.column,
      snippet: parsed.error.snippet,
    };
  }

  let rowsInput: unknown[];
  if (Array.isArray(parsed.value)) {
    if (parsed.value.length === 0) {
      return {
        ok: false,
        message: "The JSON array is empty. Provide at least one object row to convert.",
      };
    }
    rowsInput = parsed.value;
  } else if (isPlainObject(parsed.value)) {
    rowsInput = [parsed.value];
  } else {
    return {
      ok: false,
      message:
        "JSON to CSV requires an array of objects (or a single JSON object). Primitives alone cannot form table rows.",
    };
  }

  const normalizedRows: Array<Record<string, unknown>> = [];
  const headerSet = new Set<string>();

  for (let i = 0; i < rowsInput.length; i++) {
    const item = rowsInput[i];
    if (!isPlainObject(item)) {
      return {
        ok: false,
        message: `Row ${i + 1} is not a JSON object. Ensure every item inside the array is an object (e.g. {"id": 1}).`,
      };
    }
    const flattened = flattenRecord(item, nestedStrategy);
    for (const key of Object.keys(flattened)) {
      headerSet.add(key);
    }
    normalizedRows.push(flattened);
  }

  const headers = Array.from(headerSet);
  if (headers.length === 0) {
    return {
      ok: false,
      message: "No keys were found inside the JSON objects to build CSV columns.",
    };
  }

  const lines: string[] = [];
  if (includeHeader) {
    lines.push(headers.map((h) => escapeCsvCell(h, delimiter)).join(delimiter));
  }

  for (const row of normalizedRows) {
    const line = headers
      .map((header) => {
        const val = Object.prototype.hasOwnProperty.call(row, header)
          ? row[header]
          : "";
        return escapeCsvCell(serializeCellValue(val), delimiter);
      })
      .join(delimiter);
    lines.push(line);
  }

  return {
    ok: true,
    csv: lines.join("\n"),
    rowCount: normalizedRows.length,
    columnCount: headers.length,
    headers,
  };
}

/**
 * Auto-detects the delimiter from the first physical/logical record outside double quotes.
 */
function detectDelimiter(text: string): CsvDelimiter {
  const candidates: CsvDelimiter[] = [",", ";", "\t"];
  const counts: Record<CsvDelimiter, number> = { ",": 0, ";": 0, "\t": 0 };
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '"') {
      if (inQuotes && text[i + 1] === '"') {
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (!inQuotes && (ch === "\n" || ch === "\r")) {
      break;
    } else if (!inQuotes && (ch === "," || ch === ";" || ch === "\t")) {
      counts[ch] += 1;
    }
  }

  let best: CsvDelimiter = ",";
  let maxCount = 0;
  for (const candidate of candidates) {
    if (counts[candidate] > maxCount) {
      maxCount = counts[candidate];
      best = candidate;
    }
  }
  return best;
}

function parseCsvRows(
  text: string,
  delimiter: CsvDelimiter
): { ok: true; rows: string[][] } | { ok: false; message: string; line: number } {
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentField = "";
  let inQuotes = false;
  let fieldStartLine = 1;
  let line = 1;
  let justClosedQuote = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];

    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          currentField += '"';
          i += 1;
        } else {
          inQuotes = false;
          justClosedQuote = true;
        }
      } else {
        if (ch === "\r") {
          if (text[i + 1] === "\n") {
            i += 1;
          }
          currentField += "\n";
          line += 1;
        } else if (ch === "\n") {
          currentField += "\n";
          line += 1;
        } else {
          currentField += ch;
        }
      }
    } else {
      if (ch === '"' && currentField.length === 0 && !justClosedQuote) {
        inQuotes = true;
        fieldStartLine = line;
      } else if (justClosedQuote && ch !== delimiter && ch !== "\r" && ch !== "\n") {
        return {
          ok: false,
          message: `Unexpected character "${ch}" after closing quote on line ${line}.`,
          line,
        };
      } else if (ch === delimiter) {
        currentRow.push(currentField);
        currentField = "";
        justClosedQuote = false;
      } else if (ch === "\r" || ch === "\n") {
        if (ch === "\r" && text[i + 1] === "\n") {
          i += 1;
        }
        currentRow.push(currentField);
        rows.push(currentRow);
        currentRow = [];
        currentField = "";
        justClosedQuote = false;
        line += 1;
      } else {
        currentField += ch;
      }
    }
  }

  if (inQuotes) {
    return {
      ok: false,
      message: `Unclosed quoted field starting on line ${fieldStartLine}. Check for a missing closing quote (").`,
      line: fieldStartLine,
    };
  }

  if (currentField.length > 0 || currentRow.length > 0) {
    currentRow.push(currentField);
    rows.push(currentRow);
  }

  // Drop trailing blank lines safely (common at end of exported CSV files)
  while (
    rows.length > 0 &&
    rows[rows.length - 1].length === 1 &&
    rows[rows.length - 1][0] === ""
  ) {
    rows.pop();
  }

  return { ok: true, rows };
}

function normalizeHeaders(rawHeaders: string[]): string[] {
  const seen = new Map<string, number>();
  return rawHeaders.map((raw, idx) => {
    const base = raw.trim() || `column_${idx + 1}`;
    const count = seen.get(base) || 0;
    seen.set(base, count + 1);
    return count === 0 ? base : `${base}_${count + 1}`;
  });
}

function parseCellValue(raw: string, inferTypes: boolean): unknown {
  if (!inferTypes || raw === "") return raw;

  const trimmed = raw.trim();
  if (trimmed === "true") return true;
  if (trimmed === "false") return false;
  if (trimmed === "null") return null;

  // Preserve strings with leading zeros (e.g. zip codes "0042" or "0123")
  if (/^-?(0|[1-9]\d*)(\.\d+)?$/.test(trimmed)) {
    const num = Number(trimmed);
    if (Number.isFinite(num) && String(num) === trimmed) {
      return num;
    }
    if (Number.isFinite(num) && trimmed.includes(".")) {
      return num;
    }
  }

  return raw;
}

export function csvToJson(
  input: string,
  options: CsvToJsonOptions = {}
): CsvToJsonResult {
  const { delimiter = "auto", inferTypes = false } = options;

  if (!input || input.trim().length === 0) {
    return {
      ok: false,
      message: "Input is empty. Paste CSV text or load an example first.",
      line: 1,
    };
  }

  // Strip optional UTF-8 BOM
  const cleanInput = input.charCodeAt(0) === 0xfeff ? input.slice(1) : input;
  const resolvedDelimiter =
    delimiter === "auto" ? detectDelimiter(cleanInput) : delimiter;

  const parsed = parseCsvRows(cleanInput, resolvedDelimiter);
  if (!parsed.ok) {
    return parsed;
  }

  if (parsed.rows.length === 0) {
    return {
      ok: false,
      message: "No CSV rows were detected.",
      line: 1,
    };
  }

  const rawHeaders = parsed.rows[0];
  const headers = normalizeHeaders(rawHeaders);
  const dataRows = parsed.rows.slice(1);

  const maxRowLength = Math.max(
    headers.length,
    ...dataRows.map((row) => row.length)
  );
  while (headers.length < maxRowLength) {
    headers.push(`column_${headers.length + 1}`);
  }

  const objects: Array<Record<string, unknown>> = dataRows.map((row) => {
    const obj: Record<string, unknown> = {};
    for (let col = 0; col < headers.length; col++) {
      const cell = col < row.length ? row[col] : "";
      obj[headers[col]] = parseCellValue(cell, inferTypes);
    }
    return obj;
  });

  return {
    ok: true,
    json: JSON.stringify(objects, null, 2),
    rowCount: objects.length,
    columnCount: headers.length,
    headers,
    detectedDelimiter: resolvedDelimiter,
  };
}
