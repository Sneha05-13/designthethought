import { generateMockJson } from "./mockJsonGenerator";

export type SqlFormatMode = "readable" | "compact";

interface SqlToken {
  type: "word" | "string" | "comment" | "symbol" | "number" | "whitespace";
  value: string;
}

const SQL_KEYWORDS = new Set([
  "SELECT", "FROM", "WHERE", "AND", "OR", "NOT", "IN", "IS", "NULL", "AS",
  "ON", "JOIN", "INNER", "LEFT", "RIGHT", "FULL", "OUTER", "CROSS",
  "GROUP", "BY", "HAVING", "ORDER", "ASC", "DESC", "LIMIT", "OFFSET",
  "INSERT", "INTO", "VALUES", "UPDATE", "SET", "DELETE", "CREATE", "TABLE",
  "ALTER", "DROP", "PRIMARY", "KEY", "FOREIGN", "REFERENCES", "UNIQUE",
  "DEFAULT", "CHECK", "DISTINCT", "UNION", "ALL", "CASE", "WHEN", "THEN",
  "ELSE", "END", "EXISTS", "BETWEEN", "LIKE", "ILIKE", "TRUE", "FALSE",
  "COUNT", "SUM", "AVG", "MIN", "MAX",
]);

const MAJOR_CLAUSE_BREAKS = new Set([
  "SELECT", "FROM", "WHERE", "INNER JOIN", "LEFT JOIN", "RIGHT JOIN",
  "FULL JOIN", "CROSS JOIN", "JOIN", "GROUP BY", "HAVING", "ORDER BY",
  "LIMIT", "OFFSET", "INSERT INTO", "VALUES", "UPDATE", "SET", "DELETE FROM",
  "CREATE TABLE", "UNION", "UNION ALL",
]);

export function tokenizeSql(input: string): {
  tokens: SqlToken[];
  unclosedQuote: { quote: string; line: number } | null;
  unclosedCommentLine: number | null;
} {
  const tokens: SqlToken[] = [];
  let i = 0;
  let line = 1;

  while (i < input.length) {
    const ch = input[i];

    if (/\s/.test(ch)) {
      let ws = "";
      while (i < input.length && /\s/.test(input[i])) {
        if (input[i] === "\n") line += 1;
        ws += input[i];
        i += 1;
      }
      tokens.push({ type: "whitespace", value: ws });
      continue;
    }

    // Line comment --
    if (ch === "-" && input[i + 1] === "-") {
      let comment = "";
      while (i < input.length && input[i] !== "\n") {
        comment += input[i];
        i += 1;
      }
      tokens.push({ type: "comment", value: comment });
      continue;
    }

    // Block comment /* ... */
    if (ch === "/" && input[i + 1] === "*") {
      const startLine = line;
      let comment = "/*";
      i += 2;
      let closed = false;
      while (i < input.length) {
        if (input[i] === "\n") line += 1;
        if (input[i] === "*" && input[i + 1] === "/") {
          comment += "*/";
          i += 2;
          closed = true;
          break;
        }
        comment += input[i];
        i += 1;
      }
      if (!closed) {
        return { tokens, unclosedQuote: null, unclosedCommentLine: startLine };
      }
      tokens.push({ type: "comment", value: comment });
      continue;
    }

    // Quoted strings / identifiers
    if (ch === "'" || ch === '"' || ch === "`") {
      const quote = ch;
      const startLine = line;
      let literal = quote;
      i += 1;
      let closed = false;
      while (i < input.length) {
        const cur = input[i];
        if (cur === "\n") line += 1;
        literal += cur;
        i += 1;
        if (cur === quote) {
          if (input[i] === quote) {
            literal += input[i];
            i += 1;
          } else {
            closed = true;
            break;
          }
        }
      }
      if (!closed) {
        return { tokens, unclosedQuote: { quote, line: startLine }, unclosedCommentLine: null };
      }
      tokens.push({ type: "string", value: literal });
      continue;
    }

    if (/[0-9]/.test(ch)) {
      let num = "";
      while (i < input.length && /[0-9.]/.test(input[i])) {
        num += input[i];
        i += 1;
      }
      tokens.push({ type: "number", value: num });
      continue;
    }

    if (/[A-Za-z_]/.test(ch)) {
      let word = "";
      while (i < input.length && /[A-Za-z0-9_$]/.test(input[i])) {
        word += input[i];
        i += 1;
      }
      tokens.push({ type: "word", value: word });
      continue;
    }

    // Multi-char operators
    const twoChar = input.slice(i, i + 2);
    if (["<>", "!=", "<=", ">=", "||"].includes(twoChar)) {
      tokens.push({ type: "symbol", value: twoChar });
      i += 2;
      continue;
    }

    tokens.push({ type: "symbol", value: ch });
    i += 1;
  }

  return { tokens, unclosedQuote: null, unclosedCommentLine: null };
}

export function formatSql(
  input: string,
  mode: SqlFormatMode = "readable",
  uppercaseKeywords = true
): { ok: true; output: string } | { ok: false; message: string; line?: number } {
  if (!input.trim()) {
    return { ok: false, message: "Input is empty. Paste a SQL query first." };
  }

  const lexed = tokenizeSql(input);
  if (lexed.unclosedQuote) {
    return {
      ok: false,
      message: `Unclosed ${lexed.unclosedQuote.quote} quote starting on line ${lexed.unclosedQuote.line}.`,
      line: lexed.unclosedQuote.line,
    };
  }
  if (lexed.unclosedCommentLine) {
    return {
      ok: false,
      message: `Unclosed block comment /* starting on line ${lexed.unclosedCommentLine}.`,
      line: lexed.unclosedCommentLine,
    };
  }

  const sig = lexed.tokens.filter((t) => t.type !== "whitespace");
  const normalized = sig.map((tok) => {
    if (tok.type === "word" && uppercaseKeywords && SQL_KEYWORDS.has(tok.value.toUpperCase())) {
      return { ...tok, value: tok.value.toUpperCase() };
    }
    return tok;
  });

  if (mode === "compact") {
    const pieces: string[] = [];
    for (let i = 0; i < normalized.length; i++) {
      const tok = normalized[i];
      const prev = normalized[i - 1];
      const noSpaceBefore = [",", ";", ")", "."].includes(tok.value);
      const noSpaceAfter = prev && ["(", "."].includes(prev.value);
      if (i > 0 && !noSpaceBefore && !noSpaceAfter) {
        pieces.push(" ");
      }
      pieces.push(tok.value);
    }
    return { ok: true, output: pieces.join("").trim() };
  }

  let out = "";
  let parenDepth = 0;

  for (let i = 0; i < normalized.length; i++) {
    const tok = normalized[i];
    const upper = tok.value.toUpperCase();
    const nextUpper = normalized[i + 1]?.value.toUpperCase() || "";
    const twoWordClause = `${upper} ${nextUpper}`;

    if (tok.type === "comment") {
      if (out && !out.endsWith("\n")) out += " ";
      out += `${tok.value}\n${"  ".repeat(parenDepth)}`;
      continue;
    }

    if (tok.value === "(") {
      parenDepth += 1;
      out += out.endsWith(" ") || out.endsWith("\n") || out === "" ? "(" : " (";
      continue;
    }

    if (tok.value === ")") {
      parenDepth = Math.max(0, parenDepth - 1);
      out = out.trimEnd() + ")";
      continue;
    }

    if (tok.value === ";") {
      out = out.trimEnd() + ";\n";
      if (i < normalized.length - 1) out += "\n";
      continue;
    }

    if (tok.value === ",") {
      out = out.trimEnd() + ",";
      if (parenDepth === 0) {
        out += "\n  ";
      } else {
        out += " ";
      }
      continue;
    }

    if (tok.value === ".") {
      out = out.trimEnd() + ".";
      continue;
    }

    if (parenDepth === 0 && MAJOR_CLAUSE_BREAKS.has(twoWordClause)) {
      if (out.trim()) out = out.trimEnd() + "\n";
      out += `${twoWordClause} `;
      i += 1;
      continue;
    }

    if (parenDepth === 0 && MAJOR_CLAUSE_BREAKS.has(upper)) {
      if (out.trim()) out = out.trimEnd() + "\n";
      out += `${upper} `;
      continue;
    }

    if (parenDepth === 0 && (upper === "AND" || upper === "OR")) {
      out = out.trimEnd() + `\n  ${upper} `;
      continue;
    }

    const prev = normalized[i - 1];
    const needsSpace =
      out.length > 0 &&
      !out.endsWith(" ") &&
      !out.endsWith("\n") &&
      !out.endsWith("(") &&
      !out.endsWith(".") &&
      prev?.value !== ".";

    out += (needsSpace ? " " : "") + tok.value;
  }

  return { ok: true, output: out.trim() };
}

export interface SqlValidationResult {
  valid: boolean;
  statementType: string;
  errors: string[];
  warnings: string[];
}

export function validateSqlSyntax(input: string): SqlValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!input.trim()) {
    return {
      valid: false,
      statementType: "None",
      errors: ["Input is empty. Enter a SQL query to check syntax."],
      warnings: [],
    };
  }

  const lexed = tokenizeSql(input);
  if (lexed.unclosedQuote) {
    errors.push(
      `Unclosed ${lexed.unclosedQuote.quote} quote starting on line ${lexed.unclosedQuote.line}.`
    );
  }
  if (lexed.unclosedCommentLine) {
    errors.push(
      `Unclosed block comment (/*) starting on line ${lexed.unclosedCommentLine}.`
    );
  }

  const sig = lexed.tokens.filter((t) => t.type !== "whitespace" && t.type !== "comment");
  if (sig.length === 0) {
    return {
      valid: false,
      statementType: "Comment only",
      errors: ["Query contains only comments and no executable SQL statement."],
      warnings: [],
    };
  }

  // Check balanced parentheses
  let depth = 0;
  for (const tok of sig) {
    if (tok.value === "(") depth += 1;
    if (tok.value === ")") depth -= 1;
    if (depth < 0) {
      errors.push("Unexpected closing parenthesis ')' without a matching opening '('.");
      break;
    }
  }
  if (depth > 0) {
    errors.push(`Unclosed parenthesis '(' — missing ${depth} closing ')'.`);
  }

  // Check consecutive commas
  for (let i = 1; i < sig.length; i++) {
    if (sig[i].value === "," && sig[i - 1].value === ",") {
      errors.push("Duplicate consecutive comma (',,') found in query.");
      break;
    }
  }

  const words = sig.filter((t) => t.type === "word").map((t) => t.value.toUpperCase());
  const firstWord = words[0] || "UNKNOWN";

  if (firstWord === "SELECT") {
    if (words[1] === "FROM") {
      errors.push("SELECT is missing target columns or expressions before FROM.");
    }
    const fromIdx = words.indexOf("FROM");
    if (fromIdx !== -1 && fromIdx === words.length - 1) {
      errors.push("FROM clause is missing a table name.");
    }
  } else if (firstWord === "INSERT") {
    if (!words.includes("INTO")) {
      errors.push("INSERT statement is missing the INTO keyword.");
    }
    if (!words.includes("VALUES") && !words.includes("SELECT")) {
      errors.push("INSERT statement must include VALUES (...) or a SELECT subquery.");
    }
  } else if (firstWord === "UPDATE") {
    if (!words.includes("SET")) {
      errors.push("UPDATE statement is missing a SET clause.");
    }
    if (!words.includes("WHERE")) {
      warnings.push("UPDATE statement has no WHERE clause and would modify every row in the table.");
    }
  } else if (firstWord === "DELETE") {
    if (!words.includes("FROM")) {
      warnings.push("Standard SQL DELETE statements typically include DELETE FROM <table>.");
    }
    if (!words.includes("WHERE")) {
      warnings.push("DELETE statement has no WHERE clause and would delete every row in the table.");
    }
  } else if (firstWord === "CREATE") {
    if (words.includes("TABLE") && !sig.some((t) => t.value === "(")) {
      errors.push("CREATE TABLE statement is missing a column list in parentheses.");
    }
  } else if (!["ALTER", "DROP", "WITH", "EXPLAIN", "TRUNCATE"].includes(firstWord)) {
    warnings.push(
      `Uncommon starting keyword "${sig[0]?.value}" — this checker focuses on standard SQL statements (SELECT, INSERT, UPDATE, DELETE, CREATE).`
    );
  }

  if (sig[sig.length - 1]?.value !== ";") {
    warnings.push("Statement does not end with a semicolon (;). Many consoles accept this, though multi-statement scripts require semicolons.");
  }

  return {
    valid: errors.length === 0,
    statementType: firstWord,
    errors,
    warnings,
  };
}

function splitTopLevelSqlList(text: string): string[] {
  const parts: string[] = [];
  let current = "";
  let depth = 0;
  let inQuote: string | null = null;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuote) {
      current += ch;
      if (ch === inQuote) {
        if (text[i + 1] === inQuote) {
          current += text[i + 1];
          i += 1;
        } else {
          inQuote = null;
        }
      }
    } else if (ch === "'" || ch === '"') {
      inQuote = ch;
      current += ch;
    } else if (ch === "(") {
      depth += 1;
      current += ch;
    } else if (ch === ")") {
      depth -= 1;
      current += ch;
    } else if (ch === "," && depth === 0) {
      parts.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }

  if (current.trim() !== "") {
    parts.push(current.trim());
  }
  return parts;
}

function parseSqlLiteral(raw: string): unknown {
  const trimmed = raw.trim();
  if (/^NULL$/i.test(trimmed)) return null;
  if (/^TRUE$/i.test(trimmed)) return true;
  if (/^FALSE$/i.test(trimmed)) return false;

  if (trimmed.startsWith("'") && trimmed.endsWith("'") && trimmed.length >= 2) {
    return trimmed.slice(1, -1).replace(/''/g, "'");
  }
  if (trimmed.startsWith('"') && trimmed.endsWith('"') && trimmed.length >= 2) {
    return trimmed.slice(1, -1).replace(/""/g, '"');
  }
  if (/^-?(0|[1-9]\d*)(\.\d+)?$/.test(trimmed)) {
    const num = Number(trimmed);
    if (Number.isFinite(num)) return num;
  }
  return trimmed;
}

function cleanSqlIdentifier(raw: string): string {
  return raw.trim().replace(/^[`"\[]|[`"\]]$/g, "");
}

function extractTupleGroups(valuesBody: string): string[][] | null {
  const tuples: string[][] = [];
  let i = 0;
  while (i < valuesBody.length) {
    while (i < valuesBody.length && /[\s,]/.test(valuesBody[i])) i++;
    if (i >= valuesBody.length || valuesBody[i] === ";") break;
    if (valuesBody[i] !== "(") return null;

    i += 1; // skip (
    let depth = 1;
    let inQuote: string | null = null;
    let tupleInner = "";
    while (i < valuesBody.length && depth > 0) {
      const ch = valuesBody[i];
      if (inQuote) {
        tupleInner += ch;
        if (ch === inQuote) {
          if (valuesBody[i + 1] === inQuote) {
            tupleInner += valuesBody[i + 1];
            i += 1;
          } else {
            inQuote = null;
          }
        }
      } else if (ch === "'" || ch === '"') {
        inQuote = ch;
        tupleInner += ch;
      } else if (ch === "(") {
        depth += 1;
        tupleInner += ch;
      } else if (ch === ")") {
        depth -= 1;
        if (depth > 0) tupleInner += ch;
      } else {
        tupleInner += ch;
      }
      i += 1;
    }

    if (depth !== 0) return null;
    tuples.push(splitTopLevelSqlList(tupleInner));
  }
  return tuples;
}

export function sqlToJson(input: string):
  | { ok: true; json: string; rowCount: number; sourceFormat: string }
  | { ok: false; message: string } {
  const trimmed = input.trim();
  if (!trimmed) {
    return {
      ok: false,
      message: "Input is empty. Paste SQL INSERT statements or pipe-separated table output.",
    };
  }

  // Path 1: SQL INSERT INTO table (cols) VALUES (...), (...);
  if (/^INSERT\s+INTO\b/i.test(trimmed)) {
    const statements = trimmed
      .split(/;\s*(?=(?:[^']*'[^']*')*[^']*$)/)
      .map((s) => s.trim())
      .filter(Boolean);

    const rows: Array<Record<string, unknown>> = [];

    for (const stmt of statements) {
      const match = stmt.match(
        /^INSERT\s+INTO\s+[`"\[]?[\w.]+[`"\]]?\s*\(([^)]+)\)\s*VALUES\s*([\s\S]+)$/i
      );
      if (!match) {
        return {
          ok: false,
          message:
            'Unsupported INSERT syntax. Include explicit column names: INSERT INTO table_name (col1, col2) VALUES (...);',
        };
      }

      const columns = splitTopLevelSqlList(match[1]).map(cleanSqlIdentifier);
      const tupleList = extractTupleGroups(match[2]);
      if (!tupleList || tupleList.length === 0) {
        return {
          ok: false,
          message: "Could not parse VALUES (...) tuples cleanly. Check commas and quotes.",
        };
      }

      for (const tuple of tupleList) {
        if (tuple.length !== columns.length) {
          return {
            ok: false,
            message: `Column count (${columns.length}) does not match value count (${tuple.length}).`,
          };
        }
        const row: Record<string, unknown> = {};
        columns.forEach((col, idx) => {
          row[col] = parseSqlLiteral(tuple[idx]);
        });
        rows.push(row);
      }
    }

    return {
      ok: true,
      json: JSON.stringify(rows, null, 2),
      rowCount: rows.length,
      sourceFormat: "SQL INSERT statements",
    };
  }

  // Path 2: Structured table data (pipe-delimited CLI/Markdown output like | id | name |)
  const lines = trimmed
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0 && !/^[|+\-\s]+$/.test(l));

  if (lines.length >= 2 && lines[0].includes("|")) {
    const splitPipe = (line: string) =>
      line
        .replace(/^\|/, "")
        .replace(/\|$/, "")
        .split("|")
        .map((c) => c.trim());

    const headers = splitPipe(lines[0]);
    if (headers.length === 0) {
      return { ok: false, message: "No header columns detected in table input." };
    }

    const rows = lines.slice(1).map((line) => {
      const cells = splitPipe(line);
      const obj: Record<string, unknown> = {};
      headers.forEach((h, idx) => {
        const val = cells[idx] ?? "";
        obj[h] = parseSqlLiteral(val);
      });
      return obj;
    });

    return {
      ok: true,
      json: JSON.stringify(rows, null, 2),
      rowCount: rows.length,
      sourceFormat: "Structured pipe table",
    };
  }

  return {
    ok: false,
    message:
      'Unsupported input format. Paste SQL INSERT INTO statements with column names, or structured pipe-delimited table text.',
  };
}

export function formatSqlLiteral(value: unknown): string {
  if (value === null || value === undefined) return "NULL";
  if (typeof value === "boolean") return value ? "TRUE" : "FALSE";
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  const str = typeof value === "string" ? value : JSON.stringify(value);
  return `'${str.replace(/'/g, "''")}'`;
}

export function generateSqlInsertsFromRecords({
  tableName,
  columnsRaw,
  recordsJson,
  singleBatch = true,
}: {
  tableName: string;
  columnsRaw: string;
  recordsJson: string;
  singleBatch?: boolean;
}): { ok: true; sql: string; rowCount: number } | { ok: false; message: string } {
  const cleanTable = tableName.trim().replace(/[^a-zA-Z0-9_.]/g, "");
  if (!cleanTable) {
    return { ok: false, message: "Enter a valid table name (letters, numbers, underscores)." };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(recordsJson);
  } catch (err) {
    return {
      ok: false,
      message: `Records must be valid JSON: ${err instanceof Error ? err.message : "parse failed"}`,
    };
  }

  const rows: Record<string, unknown>[] = Array.isArray(parsed)
    ? parsed.filter((r): r is Record<string, unknown> => r !== null && typeof r === "object" && !Array.isArray(r))
    : parsed && typeof parsed === "object"
      ? [parsed as Record<string, unknown>]
      : [];

  if (rows.length === 0) {
    return { ok: false, message: "Provide a JSON array of at least one object record." };
  }

  const customCols = columnsRaw
    .split(",")
    .map((c) => c.trim())
    .filter(Boolean);

  const columns =
    customCols.length > 0
      ? customCols
      : Array.from(new Set(rows.flatMap((r) => Object.keys(r))));

  if (columns.length === 0) {
    return { ok: false, message: "No columns found to map into INSERT statements." };
  }

  const valueTuples = rows.map(
    (row) =>
      `(${columns.map((col) => formatSqlLiteral(row[col])).join(", ")})`
  );

  const colList = columns.join(", ");
  const sql = singleBatch
    ? `INSERT INTO ${cleanTable} (${colList})\nVALUES\n  ${valueTuples.join(",\n  ")};`
    : valueTuples
        .map((tuple) => `INSERT INTO ${cleanTable} (${colList}) VALUES ${tuple};`)
        .join("\n");

  return { ok: true, sql, rowCount: rows.length };
}

export interface SchemaColumn {
  name: string;
  type: string;
  isPrimaryKey?: boolean;
  isForeignKey?: boolean;
  referencesTable?: string;
  referencesColumn?: string;
}

export interface SchemaTable {
  name: string;
  columns: SchemaColumn[];
}

export function buildSchemaSqlDdl(tables: SchemaTable[]): string {
  return tables
    .map((table) => {
      const lines = table.columns.map((col) => {
        const parts = [`  ${col.name} ${col.type}`];
        if (col.isPrimaryKey) parts.push("PRIMARY KEY");
        if (col.isForeignKey && col.referencesTable && col.referencesColumn) {
          parts.push(`REFERENCES ${col.referencesTable}(${col.referencesColumn})`);
        }
        return parts.join(" ");
      });
      return `CREATE TABLE ${table.name} (\n${lines.join(",\n")}\n);`;
    })
    .join("\n\n");
}

export const SQL_SAMPLE_TEMPLATES: Record<
  "users" | "products" | "employees" | "orders",
  { tableName: string; schema: Record<string, string> }
> = {
  users: {
    tableName: "users",
    schema: {
      id: "uuid",
      full_name: "fullName",
      username: "username",
      email: "email",
      city: "city",
      is_active: "boolean",
      created_at: "timestamp",
    },
  },
  products: {
    tableName: "products",
    schema: {
      id: "uuid",
      vendor: "company",
      description: "text",
      price: "number",
      in_stock: "boolean",
      updated_at: "date",
    },
  },
  employees: {
    tableName: "employees",
    schema: {
      id: "uuid",
      first_name: "firstName",
      last_name: "lastName",
      email: "email",
      job_title: "jobTitle",
      city: "city",
      hired_on: "date",
    },
  },
  orders: {
    tableName: "orders",
    schema: {
      order_id: "uuid",
      customer_name: "fullName",
      customer_email: "email",
      shipping_address: "address",
      country: "country",
      total_amount: "number",
      is_paid: "boolean",
      ordered_at: "timestamp",
    },
  },
};

export function generateSampleSqlInserts({
  tableName,
  schemaObject,
  count,
  singleBatch = true,
}: {
  tableName: string;
  schemaObject: Record<string, string>;
  count: number;
  singleBatch?: boolean;
}): { ok: true; sql: string; rowCount: number } | { ok: false; message: string } {
  const generated = generateMockJson({
    schemaText: JSON.stringify(schemaObject),
    count,
    indent: 2,
  });
  if (!generated.ok) {
    return { ok: false, message: generated.error.message };
  }

  return generateSqlInsertsFromRecords({
    tableName,
    columnsRaw: Object.keys(schemaObject).join(", "),
    recordsJson: generated.output,
    singleBatch,
  });
}
