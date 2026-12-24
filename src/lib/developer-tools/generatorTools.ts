import { jsonToCsv } from "./csvTools";
import { generateMockJson, MockFieldTypeId } from "./mockJsonGenerator";

export function generateUuidList(
  count: number,
  uppercase = false,
  withHyphens = true
): string[] {
  const safeCount = Math.max(1, Math.min(100, Math.floor(count)));

  return Array.from({ length: safeCount }, () => {
    let uuid = "";
    if (
      typeof globalThis.crypto !== "undefined" &&
      typeof globalThis.crypto.randomUUID === "function"
    ) {
      uuid = globalThis.crypto.randomUUID();
    } else {
      const bytes = Array.from({ length: 16 }, () =>
        Math.floor(Math.random() * 256)
      );
      bytes[6] = (bytes[6] & 0x0f) | 0x40;
      bytes[8] = (bytes[8] & 0x3f) | 0x80;
      const hex = bytes.map((b) => b.toString(16).padStart(2, "0"));
      uuid = `${hex.slice(0, 4).join("")}-${hex.slice(4, 6).join("")}-${hex.slice(6, 8).join("")}-${hex.slice(8, 10).join("")}-${hex.slice(10, 16).join("")}`;
    }

    if (!withHyphens) {
      uuid = uuid.replace(/-/g, "");
    }
    return uppercase ? uuid.toUpperCase() : uuid;
  });
}

export interface EnvPair {
  key: string;
  value: string;
}

export function parseEnvText(raw: string): EnvPair[] {
  const pairs: EnvPair[] = [];
  const lines = raw.split(/\r?\n/);

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const cleanLine = trimmed.startsWith("export ")
      ? trimmed.slice(7).trim()
      : trimmed;
    const eqIndex = cleanLine.indexOf("=");
    if (eqIndex <= 0) continue;

    const key = cleanLine
      .slice(0, eqIndex)
      .trim()
      .replace(/[^A-Za-z0-9_]/g, "_");
    let value = cleanLine.slice(eqIndex + 1).trim();

    if (
      (value.startsWith('"') && value.endsWith('"') && value.length >= 2) ||
      (value.startsWith("'") && value.endsWith("'") && value.length >= 2)
    ) {
      value = value.slice(1, -1);
    }

    if (key) {
      pairs.push({ key, value });
    }
  }

  return pairs;
}

export function formatEnvPairs(
  pairs: EnvPair[],
  sortAlphabetically = false
): string {
  const valid = pairs
    .map((p) => ({
      key: p.key.trim().replace(/\s+/g, "_"),
      value: p.value,
    }))
    .filter((p) => p.key.length > 0);

  const ordered = sortAlphabetically
    ? [...valid].sort((a, b) => a.key.localeCompare(b.key))
    : valid;

  return ordered
    .map(({ key, value }) => {
      const needsQuotes =
        value === "" ||
        /[\s#'"\\$]/.test(value);
      if (!needsQuotes) {
        return `${key}=${value}`;
      }
      const escaped = value.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
      return `${key}="${escaped}"`;
    })
    .join("\n");
}

export interface RandomDatasetResult {
  ok: true;
  json: string;
  csv: string;
  rowCount: number;
}

export function generateRandomDataset(
  fields: Array<{ key: string; type: MockFieldTypeId }>,
  count: number
): RandomDatasetResult | { ok: false; message: string } {
  const cleanFields = fields
    .map((f) => ({ key: f.key.trim(), type: f.type }))
    .filter((f) => f.key.length > 0);

  if (cleanFields.length === 0) {
    return {
      ok: false,
      message: "Select at least one named field before generating random data.",
    };
  }

  const schema: Record<string, string> = {};
  for (const field of cleanFields) {
    schema[field.key] = field.type;
  }

  const jsonRes = generateMockJson({
    schemaText: JSON.stringify(schema),
    count,
    indent: 2,
  });

  if (!jsonRes.ok) {
    return { ok: false, message: jsonRes.error.message };
  }

  const csvRes = jsonToCsv(jsonRes.output);
  if (!csvRes.ok) {
    return { ok: false, message: csvRes.message };
  }

  return {
    ok: true,
    json: jsonRes.output,
    csv: csvRes.csv,
    rowCount: jsonRes.recordCount,
  };
}

export interface HtmlBoilerplateOptions {
  title: string;
  description: string;
  lang: string;
  includeViewport: boolean;
  includeStylesheet: boolean;
  stylesheetHref: string;
  includeScript: boolean;
  scriptSrc: string;
  includeLandmarks: boolean;
}

export function generateHtmlBoilerplate(opts: HtmlBoilerplateOptions): string {
  const safeTitle = opts.title.trim() || "Document";
  const safeLang = opts.lang.trim() || "en";
  const safeDesc = opts.description.trim();

  const headLines = [
    '  <meta charset="UTF-8" />',
  ];

  if (opts.includeViewport) {
    headLines.push('  <meta name="viewport" content="width=device-width, initial-scale=1.0" />');
  }
  if (safeDesc) {
    headLines.push(`  <meta name="description" content="${safeDesc.replace(/"/g, "&quot;")}" />`);
  }
  headLines.push(`  <title>${safeTitle.replace(/</g, "&lt;")}</title>`);
  if (opts.includeStylesheet) {
    headLines.push(`  <link rel="stylesheet" href="${opts.stylesheetHref.trim() || "styles.css"}" />`);
  }
  if (opts.includeScript) {
    headLines.push(`  <script src="${opts.scriptSrc.trim() || "main.js"}" defer></script>`);
  }

  const bodyLines = opts.includeLandmarks
    ? [
        "  <header>",
        `    <h1>${safeTitle.replace(/</g, "&lt;")}</h1>`,
        "  </header>",
        "  <main>",
        "    <p>Start building your page content here.</p>",
        "  </main>",
        "  <footer>",
        "    <p>&copy; 2026</p>",
        "  </footer>",
      ]
    : [`  <h1>${safeTitle.replace(/</g, "&lt;")}</h1>`];

  return [
    "<!DOCTYPE html>",
    `<html lang="${safeLang}">`,
    "<head>",
    ...headLines,
    "</head>",
    "<body>",
    ...bodyLines,
    "</body>",
    "</html>",
  ].join("\n");
}

export interface CssBoilerplateOptions {
  includeReset: boolean;
  includeVariables: boolean;
  includeTypography: boolean;
  includeContainer: boolean;
  includeResponsive: boolean;
}

export function generateCssBoilerplate(opts: CssBoilerplateOptions): string {
  const sections: string[] = [];

  if (opts.includeReset) {
    sections.push(
      [
        "/* Modern Box-Sizing & Reset */",
        "*,",
        "*::before,",
        "*::after {",
        "  box-sizing: border-box;",
        "}",
        "",
        "body {",
        "  margin: 0;",
        "  min-height: 100vh;",
        "}",
      ].join("\n")
    );
  }

  if (opts.includeVariables) {
    sections.push(
      [
        "/* Custom Properties */",
        ":root {",
        "  --color-bg: #f4f9fd;",
        "  --color-surface: #ffffff;",
        "  --color-text: #283d50;",
        "  --color-accent: #527d9d;",
        "  --border-color: #dce8f1;",
        "  --radius-md: 8px;",
        "}",
      ].join("\n")
    );
  }

  if (opts.includeTypography) {
    sections.push(
      [
        "/* Base Typography */",
        "body {",
        '  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;',
        "  line-height: 1.6;",
        "  color: var(--color-text, #283d50);",
        "  background-color: var(--color-bg, #f4f9fd);",
        "}",
        "",
        "img, picture, svg {",
        "  display: block;",
        "  max-width: 100%;",
        "}",
      ].join("\n")
    );
  }

  if (opts.includeContainer) {
    sections.push(
      [
        "/* Layout Container */",
        ".container {",
        "  width: min(100% - 2rem, 72rem);",
        "  margin-inline: auto;",
        "}",
      ].join("\n")
    );
  }

  if (opts.includeResponsive) {
    sections.push(
      [
        "/* Responsive Breakpoints & Reduced Motion */",
        "@media (min-width: 768px) {",
        "  .grid-two {",
        "    display: grid;",
        "    grid-template-columns: repeat(2, minmax(0, 1fr));",
        "    gap: 1.5rem;",
        "  }",
        "}",
        "",
        "@media (prefers-reduced-motion: reduce) {",
        "  *, *::before, *::after {",
        "    animation-duration: 0.01ms !important;",
        "    transition-duration: 0.01ms !important;",
        "  }",
        "}",
      ].join("\n")
    );
  }

  if (sections.length === 0) {
    return "/* Select one or more sections above to generate starter CSS. */";
  }

  return sections.join("\n\n");
}

export interface JsBoilerplateOptions {
  useStrict: boolean;
  includeDomReady: boolean;
  includeHelpers: boolean;
  includeEventListener: boolean;
  moduleExports: boolean;
}

export function generateJsBoilerplate(opts: JsBoilerplateOptions): string {
  const parts: string[] = [];

  if (opts.useStrict && !opts.moduleExports) {
    parts.push('"use strict";');
  }

  if (opts.includeHelpers) {
    parts.push(
      [
        "/**",
        " * Delay rapid updates until input settles.",
        " */",
        "function debounce(fn, delayMs = 200) {",
        "  let timerId;",
        "  return (...args) => {",
        "    clearTimeout(timerId);",
        "    timerId = setTimeout(() => fn(...args), delayMs);",
        "  };",
        "}",
        "",
        "function formatCount(count, singular, plural = `${singular}s`) {",
        "  return `${count} ${count === 1 ? singular : plural}`;",
        "}",
      ].join("\n")
    );
  }

  if (opts.includeDomReady || opts.includeEventListener) {
    const inner: string[] = [];
    if (opts.includeEventListener) {
      inner.push(
        '  const actionButton = document.querySelector("[data-action=\'run\']");',
        "  if (actionButton) {",
        '    actionButton.addEventListener("click", () => {',
        '      console.info("Action triggered.");',
        "    });",
        "  }"
      );
    } else {
      inner.push('  console.info("DOM ready.");');
    }

    if (opts.includeDomReady) {
      parts.push(
        [
          'document.addEventListener("DOMContentLoaded", () => {',
          ...inner,
          "});",
        ].join("\n")
      );
    } else {
      parts.push(inner.map((l) => l.replace(/^  /, "")).join("\n"));
    }
  }

  if (opts.moduleExports && opts.includeHelpers) {
    parts.push("export { debounce, formatCount };");
  }

  if (parts.length === 0) {
    return "// Select template options above to generate starter JavaScript.";
  }

  return parts.join("\n\n");
}
