import type { DeveloperToolIconName } from "@/components/developer-tools/ToolIcon";
import { frontendCssTools } from "./developer-tools/frontendToolsData";
import { databaseSqlTools } from "./developer-tools/databaseToolsData";
import { gitDevopsTools } from "./developer-tools/gitDevopsToolsData";
import { developerGeneratorsTools } from "./developer-tools/generatorsToolsData";

export type { DeveloperToolIconName };

export type DeveloperToolSlug =
  | "json-formatter"
  | "json-validator"
  | "json-minifier"
  | "json-viewer"
  | "json-to-csv"
  | "csv-to-json"
  | "mock-json-generator"
  | "css-gradient-generator"
  | "color-palette-generator"
  | "color-contrast-checker"
  | "css-box-shadow-generator"
  | "css-flexbox-playground"
  | "css-border-radius-generator"
  | "sql-formatter"
  | "sql-query-validator"
  | "sql-to-json-converter"
  | "sql-insert-generator"
  | "database-schema-visualizer"
  | "sample-sql-data-generator"
  | "gitignore-generator"
  | "git-command-explorer"
  | "cron-expression-generator"
  | "unix-timestamp-converter"
  | "regex-tester"
  | "hash-generator"
  | "uuid-generator"
  | "env-formatter"
  | "random-data-generator"
  | "html-boilerplate-generator"
  | "css-boilerplate-generator"
  | "javascript-boilerplate-generator";

export interface DeveloperToolCategory {
  id: "json-data" | "frontend-css" | "database-sql" | "git-devops" | "generators";
  name: string;
  description: string;
  intro: string;
  seoTitle: string;
  metaDescription: string;
  href: string;
  status: "active";
  badge: string;
  workflowSummary?: string;
  faqs?: DeveloperToolFaq[];
}

export interface DeveloperToolFaq {
  question: string;
  answer: string;
}

export interface DeveloperToolDefinition {
  slug: DeveloperToolSlug;
  name: string;
  shortDescription: string;
  h1: string;
  subtitle: string;
  seoTitle: string;
  metaDescription: string;
  category: string;
  categoryId: DeveloperToolCategory["id"];
  iconName: DeveloperToolIconName;
  keywords: string[];
  exampleInput: string;
  placeholder: string;
  howItWorks: {
    heading: string;
    paragraphs: string[];
    steps: string[];
  };
  useCases?: string[];
  workedExample?: {
    label: string;
    input: string;
    output: string;
  };
  audience?: string;
  limitations?: string;
  extraNote?: {
    title: string;
    body: string;
  };
  faqs: DeveloperToolFaq[];
  relatedSlugs: DeveloperToolSlug[];
}

export const developerToolCategories: DeveloperToolCategory[] = [
  {
    id: "json-data",
    name: "JSON & Data",
    description:
      "Format, validate, minify, inspect nested trees, generate mock payloads, and convert cleanly between JSON and CSV.",
    intro:
      "Client-side JSON and tabular data utilities designed for strict syntax checking, tree exploration, RFC 4180 CSV conversions, and realistic test payload generation.",
    seoTitle: "JSON & Data Tools — Format & Convert",
    metaDescription:
      "Format, validate, minify, view nested JSON trees, generate mock JSON payloads, and convert JSON and CSV locally in your browser.",
    href: "/developer-tools",
    status: "active",
    badge: "7 Tools Live",
  },
  {
    id: "frontend-css",
    name: "Frontend & CSS",
    description:
      "Build linear/radial/conic gradients, accessible WCAG color palettes, layered box shadows, Flexbox layouts, and border radii.",
    intro:
      "Visual CSS and accessibility helpers built for UI developers who want clean CSS declarations, WCAG contrast verification, and interactive layout testing locally.",
    seoTitle: "Frontend & CSS Tools Online",
    metaDescription:
      "Generate CSS gradients, accessible WCAG color palettes, contrast checks, box shadows, Flexbox layouts, and border radius values in your browser.",
    href: "/developer-tools/frontend-css",
    status: "active",
    badge: "6 Tools Live",
    workflowSummary:
      "Frontend UI engineers and designers frequently jump between choosing accessible color pairs, testing elevation shadows, and tuning responsive Flexbox tracks. Keeping gradient, palette, WCAG contrast, shadow, Flexbox, and border-radius tools together eliminates trial-and-error CSS reloading and ensures generated properties copy directly into stylesheets or Tailwind configs.",
    faqs: [
      {
        question: "Do these CSS generators add vendor prefixes or bloat?",
        answer:
          "No. They emit clean modern standard CSS properties (plus sensible solid background fallbacks for gradients) ready for production stylesheets.",
      },
      {
        question: "Can I check accessibility contrast on generated palettes?",
        answer:
          "Yes. Copy any HEX code from the Color Palette Generator straight into the WCAG Color Contrast Checker to verify AA and AAA readability.",
      },
      {
        question: "Do any color or layout configurations get uploaded?",
        answer:
          "Never. All color math, contrast ratios, and CSS previews compute immediately in local browser state.",
      },
    ],
  },
  {
    id: "database-sql",
    name: "Database & SQL",
    description:
      "Format SQL queries, run local syntax checks, convert between SQL INSERTs and JSON, model ER schemas, and generate SQL seed scripts.",
    intro:
      "Local SQL formatting, lexical validation, schema modeling, and seed-data utilities built strictly in your browser with zero database credentials or connections.",
    seoTitle: "Database & SQL Tools Online",
    metaDescription:
      "Format SQL queries, check syntax errors locally, convert SQL INSERTs to JSON, visualize schemas, and generate SQL seed data in your browser.",
    href: "/developer-tools/database-sql",
    status: "active",
    badge: "6 Tools Live",
    workflowSummary:
      "Working safely with database queries requires clean formatting before code review, reliable quote escaping in INSERT scripts, and quick seed fixtures during local migrations. Running all SQL parsing, validation, and DDL modeling strictly inside the browser protects internal table schemas and prevents accidental production database exposure.",
    faqs: [
      {
        question: "Does any SQL tool connect to a live database server?",
        answer:
          "No. Formatting, syntax checking, SQL-to-JSON extraction, schema diagrams, and seed generation run offline in browser memory with zero credentials.",
      },
      {
        question: "Which SQL dialects do the formatting and INSERT tools fit?",
        answer:
          "They target ANSI-standard SQL patterns compatible across PostgreSQL, MySQL, MariaDB, and SQLite (such as doubled single quotes '' for escaped apostrophes).",
      },
      {
        question: "Can I export generated SQL schemas and seed statements?",
        answer:
          "Yes. Every SQL output panel includes instant Copy and downloadable .sql file export.",
      },
    ],
  },
  {
    id: "git-devops",
    name: "Git & DevOps",
    description:
      "Assemble combined .gitignore files, search Git commands, explain 5-field cron schedules, convert Unix epochs, test regexes, and hash text.",
    intro:
      "Everyday version-control, scheduling, regular expression, timestamp, and Web Crypto digest utilities running reliably inside your browser.",
    seoTitle: "Git & DevOps Tools Online",
    metaDescription:
      "Generate .gitignore files, browse Git commands, build 5-field cron schedules, convert Unix timestamps, test JS regexes, and hash text locally.",
    href: "/developer-tools/git-devops",
    status: "active",
    badge: "6 Tools Live",
    workflowSummary:
      "Daily deployment, CI pipelines, and Git maintenance involve recurring utility chores: verifying cron schedules before shipping scheduled jobs, checking epoch expirations on tokens, debugging JavaScript regex capture groups, and generating clean .gitignore rules for new repositories.",
    faqs: [
      {
        question: "Does the Regex Tester run real JavaScript RegExp rules?",
        answer:
          "Yes. Patterns run directly inside your browser's JavaScript RegExp engine with selectable g, i, m, s, and u flags.",
      },
      {
        question: "How are cryptographic hashes computed without a backend?",
        answer:
          "The Hash Generator uses the browser-native Web Crypto API (crypto.subtle.digest) for SHA-1, SHA-256, and SHA-512.",
      },
      {
        question: "What timezone do generated cron expressions assume?",
        answer:
          "Standard 5-field cron syntax does not carry timezone metadata inside the string; most cloud runners execute in UTC while host servers use local machine time.",
      },
    ],
  },
  {
    id: "generators",
    name: "Developer Generators",
    description:
      "Generate cryptographic UUIDs, format .env files safely, export random JSON/CSV fixtures, and download clean HTML, CSS, and JS boilerplates.",
    intro:
      "Fast starter generators for cryptographic UUID v4 IDs, clean .env templates, tabular random datasets, and semantic HTML5, CSS, and JavaScript boilerplates.",
    seoTitle: "Developer Generators Online",
    metaDescription:
      "Generate cryptographic UUID v4 batches, format .env variables safely, export random JSON/CSV data, and download HTML, CSS, and JS boilerplates.",
    href: "/developer-tools/generators",
    status: "active",
    badge: "6 Tools Live",
    workflowSummary:
      "Starting a fresh prototype or test fixture should take seconds, not repetitive boilerplate setup. These local generators produce cryptographically random UUID v4 strings, safely quoted .env templates, tabular JSON/CSV fixtures, and lightweight standards-compliant HTML5, CSS, and JavaScript starter files.",
    faqs: [
      {
        question: "Are generated UUIDs truly random?",
        answer:
          "Yes. The UUID v4 Generator uses crypto.randomUUID() backed by the browser's cryptographically secure random number generator.",
      },
      {
        question: "Is it safe to format .env files in the browser?",
        answer:
          "Formatting runs purely in client memory without network transmission or storage, though best security practice is to format template (.env.example) keys here and insert production secrets directly in your terminal.",
      },
      {
        question: "Can I download generated boilerplates directly?",
        answer:
          "Yes. HTML, CSS, JavaScript, .env, JSON, and CSV outputs all include one-click copy and browser file download buttons.",
      },
    ],
  },
];

const rawDeveloperTools: DeveloperToolDefinition[] = [
  {
    slug: "json-formatter",
    name: "JSON Formatter",
    shortDescription:
      "Beautify compact or messy JSON with clean 2-space, 4-space, or tab indentation and syntax error feedback.",
    h1: "JSON Formatter",
    subtitle:
      "Paste raw or compact JSON to format it with consistent indentation directly in your browser.",
    seoTitle: "JSON Formatter Online — Beautify JSON",
    metaDescription:
      "Format and beautify raw JSON online with 2-space, 4-space, or tab indentation. Runs locally in your browser with instant syntax error checks.",
    category: "JSON & Data",
    categoryId: "json-data",
    iconName: "braces",
    keywords: ["json formatter", "beautify json", "pretty print json", "indent json"],
    placeholder: '{\n  "service": "design-the-thought",\n  "status": "ready"\n}',
    exampleInput:
      '{"project":"Design The Thought","toolkit":{"phase":1,"category":"JSON & Data","runsLocally":true,"tools":["JSON Formatter","JSON Validator","JSON Minifier","JSON Viewer","JSON to CSV","CSV to JSON"]},"metadata":{"version":1,"nullField":null}}',
    howItWorks: {
      heading: "How the JSON Formatter Works",
      paragraphs: [
        "Compressed API responses and webhook payloads often arrive on a single dense line, making missing commas, nested arrays, or mismatched field names hard to spot. This formatter parses your input using strict RFC 8259 JSON rules and re-serializes it with predictable line breaks and indentation.",
        "Every step runs inside JavaScript memory in your browser tab. Your payloads are never sent to a remote server, logged to an API, or stored in cookies.",
      ],
      steps: [
        "Paste minified or poorly indented JSON into the input editor (or load the sample payload).",
        "Choose 2 spaces, 4 spaces, or tabs for your indentation style.",
        "Click Format JSON to validate syntax and generate clean, copy-ready output.",
      ],
    },
    useCases: [
      "Expand single-line REST API or GraphQL webhook logs before debugging response fields.",
      "Standardize package.json, tsconfig.json, or app config indentation across a team pull request.",
      "Verify structured outputs returned by LLM JSON mode before wiring up frontend parsers.",
    ],
    workedExample: {
      label: "Minified API object to 2-space formatted JSON",
      input: '{"service":"toolkit","ok":true,"items":[1,2]}',
      output: '{\n  "service": "toolkit",\n  "ok": true,\n  "items": [\n    1,\n    2\n  ]\n}',
    },
    faqs: [
      {
        question: "Does formatting JSON change any data values?",
        answer:
          "No. Formatting only adjusts whitespace, line breaks, and indentation outside strings. Keys, numbers, booleans, arrays, and string contents stay identical.",
      },
      {
        question: "Why does trailing comma or single-quoted JSON fail to format?",
        answer:
          "Standard JSON (RFC 8259) requires double quotes around keys and strings and disallows trailing commas or comments. If a snippet comes from JavaScript object syntax, fix quotes or trailing commas and re-run.",
      },
      {
        question: "Is my JSON uploaded anywhere when I format it?",
        answer:
          "No. All parsing and formatting execute locally in your browser with zero network requests and no server storage.",
      },
    ],
    relatedSlugs: ["json-validator", "json-minifier", "json-viewer"],
  },
  {
    slug: "json-validator",
    name: "JSON Validator",
    shortDescription:
      "Check JSON syntax against RFC 8259, spot exact line and column errors, and inspect root structure.",
    h1: "JSON Validator",
    subtitle:
      "Verify JSON syntax and pinpoint broken quotes, trailing commas, or bracket mismatches locally.",
    seoTitle: "JSON Validator — Check Syntax & Errors",
    metaDescription:
      "Validate JSON syntax locally against RFC 8259. Pinpoint exact line and column errors, inspect nesting depth, and count keys with zero uploads.",
    category: "JSON & Data",
    categoryId: "json-data",
    iconName: "check",
    keywords: ["json validator", "validate json", "json syntax checker", "json lint"],
    placeholder: '{\n  "valid": true,\n  "items": [1, 2, 3]\n}',
    exampleInput:
      '{\n  "article": "What Is Cloud Computing",\n  "published": true,\n  "metrics": {\n    "sections": 9,\n    "faqs": 7\n  },\n  "tags": ["cloud", "infrastructure", "iaas"]\n}',
    howItWorks: {
      heading: "How the JSON Validator Works",
      paragraphs: [
        "Even a single stray trailing comma or unescaped quotation mark can crash a configuration file or API integration. The JSON Validator runs strict native JSON parsing and inspects any syntax exception to surface the exact line, column, and offending snippet.",
        "When input passes validation, the validator summarizes root structure (object or array), total nodes, nesting depth, and UTF-8 byte size so you can verify payload shape before shipping.",
      ],
      steps: [
        "Paste JSON from an API response, config file, or prompt output.",
        "Click Validate JSON to test syntax strictly without modifying values.",
        "Review the status banner for exact error coordinates or structural summary details.",
      ],
    },
    useCases: [
      "Locate stray trailing commas or unescaped quotes in CI/CD or localization JSON files.",
      "Inspect payload shape, nesting depth, and total node count before saving webhook fixtures.",
      "Verify hand-edited configuration payloads without risking runtime JSON.parse crashes.",
    ],
    workedExample: {
      label: "Catching a trailing comma syntax error before parsing",
      input: '{\n  "debug": true,\n  "port": 3000,\n}',
      output: "Invalid JSON — trailing comma after 3000 before closing '}' at line 4.",
    },
    faqs: [
      {
        question: "What makes JSON valid vs. invalid?",
        answer:
          "Valid JSON uses double-quoted property names, double-quoted strings, valid escapes, and only numbers, booleans, null, arrays, or objects. Comments, undefined, single quotes, and trailing commas are invalid.",
      },
      {
        question: "Will an empty input box count as valid JSON?",
        answer:
          "No. Empty or whitespace-only input is clearly reported as missing content rather than valid JSON.",
      },
      {
        question: "Can I validate sensitive API responses safely here?",
        answer:
          "Yes. Validation executes entirely inside your local browser session—nothing is sent to external servers or saved in localStorage.",
      },
    ],
    relatedSlugs: ["json-formatter", "json-viewer", "json-minifier"],
  },
  {
    slug: "json-minifier",
    name: "JSON Minifier",
    shortDescription:
      "Strip unnecessary spaces, tabs, and newlines from valid JSON to reduce payload size.",
    h1: "JSON Minifier",
    subtitle:
      "Compress valid JSON into a compact single-line string while preserving every underlying value.",
    seoTitle: "JSON Minifier — Compress JSON Locally",
    metaDescription:
      "Minify JSON online by removing whitespace and line breaks while preserving exact keys and strings. Instant byte-savings check in your browser.",
    category: "JSON & Data",
    categoryId: "json-data",
    iconName: "minimize",
    keywords: ["json minifier", "minify json", "compress json", "compact json"],
    placeholder: '{\n  "name": "Toolkit",\n  "compact": true\n}',
    exampleInput:
      '{\n  "service": "developer-toolkit",\n  "environment": "production",\n  "features": [\n    "local-processing",\n    "zero-network-calls",\n    "strict-parsing"\n  ],\n  "limits": {\n    "maxDepthNote": "safe",\n    "retries": 3\n  }\n}',
    howItWorks: {
      heading: "How the JSON Minifier Works",
      paragraphs: [
        "Readable multi-line JSON is ideal for humans editing config files, yet unnecessary spaces and indentation inflate HTTP payloads, environment variables, and inline script blocks. Minifying parses your JSON first—ensuring syntax stays valid—and serializes it cleanly without structural whitespace.",
        "Spaces inside string values remain completely intact; only formatting spaces and line breaks between tokens are removed.",
      ],
      steps: [
        "Paste formatted JSON into the input editor.",
        "Click Minify JSON to parse and re-serialize without whitespace.",
        "Check the byte savings summary and copy the compact single-line result.",
      ],
    },
    useCases: [
      "Pack multi-line JSON credentials or service configs into a single-line environment variable.",
      "Shrink JSON-LD structured data blocks or static API fixtures before embedding them inline.",
      "Reduce request body weight when manually testing curl commands or HTTP clients.",
    ],
    workedExample: {
      label: "Pretty-printed config compressed to a single line",
      input: '{\n  "env": "prod",\n  "flags": [true, false]\n}',
      output: '{"env":"prod","flags":[true,false]}',
    },
    faqs: [
      {
        question: "Does minifying JSON delete spaces inside string values?",
        answer:
          "No. Only formatting whitespace outside quotes is removed. Spaces, punctuation, and line breaks inside string values are preserved exactly.",
      },
      {
        question: "What happens if the input has a syntax error?",
        answer:
          "Because the minifier parses JSON strictly before compressing it, invalid JSON triggers a clear line-and-column error instead of producing broken output.",
      },
      {
        question: "When should I minify JSON?",
        answer:
          "Minifying is useful when storing JSON inside single-line environment variables, query payloads, or embedded configuration scripts where byte size matters.",
      },
    ],
    relatedSlugs: ["json-formatter", "json-validator", "json-to-csv"],
  },
  {
    slug: "json-viewer",
    name: "JSON Viewer",
    shortDescription:
      "Explore nested JSON objects and arrays as an interactive, collapsible tree with clear data types.",
    h1: "JSON Viewer",
    subtitle:
      "Inspect deeply nested JSON structures in an expandable tree with color-coded types and path copying.",
    seoTitle: "JSON Viewer — Interactive Tree Reader",
    metaDescription:
      "Inspect nested JSON payloads as an interactive collapsible tree. Filter keys, verify value types, and copy JSON paths locally in your browser.",
    category: "JSON & Data",
    categoryId: "json-data",
    iconName: "tree",
    keywords: ["json viewer", "json tree viewer", "inspect json", "nested json reader"],
    placeholder: '{\n  "user": {\n    "id": 42,\n    "roles": ["editor", "reviewer"]\n  }\n}',
    exampleInput:
      '{\n  "publication": "Design The Thought",\n  "updatedAt": "2026-12-24",\n  "active": true,\n  "author": {\n    "name": "Editorial Desk",\n    "verified": true,\n    "focusAreas": ["AI", "Web Engineering", "Developer Tools"]\n  },\n  "endpoints": [\n    { "path": "/developer-tools/json-formatter", "phase": 1, "localOnly": true },\n    { "path": "/developer-tools/csv-to-json", "phase": 1, "localOnly": true }\n  ],\n  "deprecatedNotice": null\n}',
    howItWorks: {
      heading: "How the JSON Viewer Works",
      paragraphs: [
        "Large API responses with five or six levels of nested arrays quickly become tiring to scan in plain text. The JSON Viewer parses your payload locally into a structured tree so you can collapse noisy branches, inspect exact value types (string, number, boolean, null, object, array), and filter keys immediately.",
        "For huge arrays or deep payloads, collapsed subtrees stay unmounted until expanded, and long arrays paginate cleanly inside the tree so your browser stays responsive.",
      ],
      steps: [
        "Paste JSON into the left editor and click View Tree (or load the example).",
        "Click any object or array row to expand or collapse nested branches.",
        "Use the filter box to highlight matching keys or copy individual values and paths.",
      ],
    },
    useCases: [
      "Explore deeply nested GraphQL, Stripe, or Analytics payloads without scrolling hundreds of lines.",
      "Distinguish stringified numbers (\"42\") from numeric primitives (42) and explicit nulls visually.",
      "Copy exact dot/bracket JSON paths while writing frontend selectors or data extractors.",
    ],
    workedExample: {
      label: "Deep JSON object folded into inspectable typed nodes",
      input: '{"user":{"id":42,"roles":["editor","admin"],"active":true}}',
      output: "user (object {3}) -> id: 42 (number), roles: [2] (array), active: true (boolean)",
    },
    faqs: [
      {
        question: "How does the JSON Viewer keep large payloads fast?",
        answer:
          "Collapsed nodes do not mount child DOM trees until expanded, and oversized arrays render in safe batches with an option to load more items on demand.",
      },
      {
        question: "Which data types does the tree highlight?",
        answer:
          "Every leaf and container node displays distinct styling for objects, arrays (with item count), strings, numbers, booleans, and null.",
      },
      {
        question: "Can I copy a specific nested value or path?",
        answer:
          "Yes. Hovering or focusing a tree row gives you a quick action to copy that node's JSON path or value cleanly.",
      },
    ],
    relatedSlugs: ["json-formatter", "json-validator", "json-to-csv"],
  },
  {
    slug: "json-to-csv",
    name: "JSON to CSV",
    shortDescription:
      "Convert arrays of JSON objects into RFC 4180 CSV with nested object handling and file download.",
    h1: "JSON to CSV Converter",
    subtitle:
      "Turn JSON object arrays into spreadsheet-ready CSV with safe quoting and local file download.",
    seoTitle: "JSON to CSV Converter — Export Arrays",
    metaDescription:
      "Convert JSON object arrays to spreadsheet-ready CSV locally. Handles nested dot-notation objects, RFC 4180 quote escaping, copy, and .csv export.",
    category: "JSON & Data",
    categoryId: "json-data",
    iconName: "table",
    keywords: ["json to csv", "convert json to csv", "export json to spreadsheet", "json csv"],
    placeholder: '[\n  { "id": 1, "name": "Ada", "role": "Engineer" },\n  { "id": 2, "name": "Alan", "role": "Researcher" }\n]',
    exampleInput:
      '[\n  {\n    "id": 101,\n    "title": "JSON Formatter",\n    "category": "JSON & Data",\n    "config": { "indent": 2, "localOnly": true },\n    "tags": ["json", "format"]\n  },\n  {\n    "id": 102,\n    "title": "CSV, Quotes & \\"Escaping\\" Guide",\n    "category": "JSON & Data",\n    "config": { "indent": 4, "localOnly": true },\n    "tags": ["csv", "rfc4180"]\n  },\n  {\n    "id": 103,\n    "title": "JSON Viewer",\n    "category": "JSON & Data",\n    "config": { "indent": 2 },\n    "note": null\n  }\n]',
    howItWorks: {
      heading: "How JSON to CSV Handles Headers and Nested Data",
      paragraphs: [
        "Tabular spreadsheets cannot natively express arbitrary tree depth, so converting JSON to CSV requires consistent rules across sparse records, nested objects, arrays, and special punctuation.",
        "This converter scans every record in your JSON array to collect the complete set of column headers (so optional keys appearing only on row 3 still receive their own column). Fields containing commas, double quotes, or line breaks are wrapped in quotes with internal quotes doubled per RFC 4180.",
      ],
      steps: [
        "Paste a JSON array of objects (or a single JSON object) into the input box.",
        "Select your delimiter (comma, semicolon, or tab) and choose how nested objects should appear.",
        "Click Convert to CSV, then copy the result or download it directly as a .csv file.",
      ],
    },
    extraNote: {
      title: "How Nested Data Is Represented",
      body: "In Dot-Notation Flatten mode (default), nested objects like {\"config\": {\"indent\": 2}} become column header config.indent, while nested arrays such as [\"json\", \"format\"] serialize cleanly as compact JSON strings ([\"json\",\"format\"]) inside the cell. Switch to JSON Stringify mode if you want entire nested objects kept as a single JSON column.",
    },
    useCases: [
      "Export API response arrays into CSV reports ready for Excel, Google Sheets, or LibreOffice.",
      "Flatten nested user or order metadata cleanly into uniform spreadsheet columns.",
      "Produce tab-separated (TSV) or semicolon-delimited exports for regional spreadsheet locales.",
    ],
    workedExample: {
      label: "Nested object array converted with dot-notation headers",
      input: '[{"id":1,"meta":{"plan":"pro"}},{"id":2,"name":"Ada"}]',
      output: 'id,meta.plan,name\n1,pro,\n2,,Ada',
    },
    faqs: [
      {
        question: "How are nested JSON objects represented in CSV?",
        answer:
          "By default, nested plain objects are flattened using dot-notation column headers (for example user.address.city). Nested arrays are serialized as compact JSON strings so no values are dropped.",
      },
      {
        question: "What happens if some objects are missing keys?",
        answer:
          "The converter inspects all objects in the array to build a unified column list and leaves empty cells wherever an individual record omits a key or sets it to null.",
      },
      {
        question: "Are commas, quotes, and newlines inside values escaped?",
        answer:
          "Yes. Any cell containing the active delimiter, quotation marks, or line breaks is automatically quoted, with existing double quotes escaped as paired double quotes (\"\").",
      },
    ],
    relatedSlugs: ["csv-to-json", "json-viewer", "json-formatter"],
  },
  {
    slug: "csv-to-json",
    name: "CSV to JSON",
    shortDescription:
      "Parse RFC 4180 CSV with quoted fields, escaped quotes, and multiline cells into formatted JSON.",
    h1: "CSV to JSON Converter",
    subtitle:
      "Parse CSV headers, quoted commas, and multiline cells into clean JSON arrays locally.",
    seoTitle: "CSV to JSON Converter — RFC 4180 Parser",
    metaDescription:
      "Parse CSV headers, quoted commas, escaped quotes, and multiline cells into clean JSON arrays locally. Auto-detects delimiters with .json export.",
    category: "JSON & Data",
    categoryId: "json-data",
    iconName: "fileJson",
    keywords: ["csv to json", "convert csv to json", "csv parser", "csv json converter"],
    placeholder: 'id,name,notes\n1,Maya,"Likes JSON, CSV"\n2,Liam,"Line one\nLine two"',
    exampleInput:
      'id,name,role,notes,active\n1,"Maya Lin",Engineer,"Handles commas, ""quotes"", and\nmultiline notes cleanly",true\n2,"Noah Patel",Designer,,false\n3,"Sofia Alvarez",Analyst,"Uses ISO code 0042",true',
    howItWorks: {
      heading: "How the CSV to JSON Parser Works",
      paragraphs: [
        "Naive CSV tools split lines on newline characters and split cells on commas, which immediately breaks on real spreadsheet exports containing commas inside addresses, escaped quotes (\"\"), or line breaks inside a quoted cell.",
        "This tool uses a character-by-character state-machine parser following RFC 4180 rules. It tracks quoted state across newlines, unescapes doubled quotes, maps the header row to object property keys, handles empty cells consistently, and outputs indented JSON ready to copy or download as a .json file.",
      ],
      steps: [
        "Paste CSV text with a header row (comma, semicolon, or tab separated).",
        "Leave delimiter on Auto-detect or choose a specific separator, and optionally enable primitive type detection.",
        "Click Convert to JSON to inspect, copy, or download the structured JSON array.",
      ],
    },
    extraNote: {
      title: "Empty Cells & Optional Type Inference",
      body: "By default, every CSV cell converts cleanly to a string and empty cells become \"\". If you enable Auto-detect numbers, booleans & null, values like true, false, null, and standard numbers (excluding leading-zero codes like 0042) convert to native JSON types while empty cells stay \"\".",
    },
    useCases: [
      "Convert spreadsheet exports containing commas or line breaks inside addresses into clean API fixtures.",
      "Transform customer lists or product catalogs from Google Sheets into static JSON imports.",
      "Preserve leading-zero identifiers like ZIP codes (0042) as strings instead of corrupting them.",
    ],
    workedExample: {
      label: "Quoted commas and empty cells parsed into structured JSON",
      input: 'id,city,zip\n1,"Austin, TX",78701\n2,,0042',
      output: '[\n  { "id": "1", "city": "Austin, TX", "zip": "78701" },\n  { "id": "2", "city": "", "zip": "0042" }\n]',
    },
    faqs: [
      {
        question: "Does this handle commas and line breaks inside quoted CSV cells?",
        answer:
          "Yes. Because it parses character by character rather than splitting blindly by lines or commas, quoted fields containing commas, doubled quotes (\"\"), and embedded newlines parse into the right object fields.",
      },
      {
        question: "How are empty cells converted?",
        answer:
          "Empty cells between delimiters or trailing delimiters become empty strings (\"\") consistently under each matching header key.",
      },
      {
        question: "Can I convert tab-separated (TSV) or semicolon-separated files?",
        answer:
          "Yes. Auto-detect checks the header row for comma, semicolon, or tab delimiters outside quotes, and you can also select any delimiter manually.",
      },
    ],
    relatedSlugs: ["json-to-csv", "json-formatter", "json-validator"],
  },
  {
    slug: "mock-json-generator",
    name: "Mock JSON Generator",
    shortDescription:
      "Generate realistic fake JSON test data from presets or custom schemas with copy and .json download.",
    h1: "Mock JSON Generator",
    subtitle:
      "Generate sample API data and realistic JSON test fixtures from custom schemas or presets directly in your browser.",
    seoTitle: "Mock JSON Generator — Fake JSON Data",
    metaDescription:
      "Generate realistic fake JSON test data from presets or custom schemas in your browser. Create varied sample API payloads with copy and .json export.",
    category: "JSON & Data",
    categoryId: "json-data",
    iconName: "database",
    keywords: [
      "mock json generator",
      "generate fake json data",
      "json test data generator",
      "generate sample api data",
      "dummy json generator",
    ],
    placeholder:
      '{\n  "id": "uuid",\n  "name": "fullName",\n  "email": "email",\n  "age": "age",\n  "isActive": "boolean"\n}',
    exampleInput:
      '{\n  "id": "uuid",\n  "name": "fullName",\n  "username": "username",\n  "email": "email",\n  "age": "age",\n  "city": "city",\n  "country": "country",\n  "isActive": "boolean",\n  "joinedAt": "date"\n}',
    howItWorks: {
      heading: "What Mock JSON Generator Does & How to Use It",
      paragraphs: [
        "A Mock JSON Generator creates realistic, varied sample records modeled after your own JSON schema—letting frontend, QA, and API engineers build UI states, test pagination, or seed local prototypes before a backend endpoint is ready. Instead of hand-typing repetitive placeholder objects, you define field types once and generate structured arrays locally.",
        "Whether you need to generate fake JSON data for an interface mockup or build a quick JSON test data generator fixture with nested objects, everything compiles inside JavaScript memory in your browser tab with zero server calls.",
      ],
      steps: [
        "Pick a ready-made preset (Users, Products, Employees, Orders, Blog Posts) or write your own JSON schema mapping keys to built-in field types.",
        "Set your record count (1–500), choose pretty indentation or minified output, and optionally specify a root wrapper key such as data.",
        "Click Generate Mock JSON to inspect varied sample API data, then copy the result or download it directly as a .json file.",
      ],
    },
    extraNote: {
      title: "Practical Use Cases for Sample JSON Data",
      body: "Teams commonly use generated JSON payloads to prototype React tables and mobile feeds before APIs exist, test empty vs. multi-page list states, seed local QA scripts, convert arrays into spreadsheets with JSON to CSV, or inspect nested fixtures inside JSON Viewer and JSON Formatter.",
    },
    useCases: [
      "Build realistic UI table and pagination mocks before backend endpoints are deployed.",
      "Generate nested test fixtures wrapped in custom response keys such as { data: [...] }.",
      "Seed automated QA integration tests with varied emails, UUIDs, dates, and boolean flags.",
    ],
    workedExample: {
      label: "Custom 3-field user schema generating sample records",
      input: '{\n  "id": "uuid",\n  "name": "fullName",\n  "active": "boolean"\n}',
      output: '[\n  {\n    "id": "9f2a4c18-...",\n    "name": "Elena Foster",\n    "active": true\n  }\n]',
    },
    faqs: [
      {
        question: "How do custom schemas work in the Mock JSON Generator?",
        answer:
          "Write any JSON object where each property value is one of the 20 built-in field type names—for example {\"id\": \"uuid\", \"name\": \"fullName\", \"email\": \"email\", \"age\": \"age\", \"isActive\": \"boolean\"}. Nested objects and typed arrays are supported too.",
      },
      {
        question: "Are generated emails, phone numbers, and URLs real personal data?",
        answer:
          "No. Records combine varied sample names with non-personal demo domains (such as example.com) and North American 555 test phone blocks so your test fixtures never expose real people's contact info.",
      },
      {
        question: "How many records can I generate at once?",
        answer:
          "You can generate anywhere from 1 to 500 records per run directly in the browser without slowing down preview rendering or clipboard copying.",
      },
      {
        question: "Is my custom schema or generated JSON sent to a server?",
        answer:
          "Never. Schema validation, random generation, formatting, and .json downloads run 100% client-side with zero network requests and no database or localStorage persistence.",
      },
      {
        question: "Can I check or convert the generated JSON afterward?",
        answer:
          "Yes. Copy the output into JSON Viewer to inspect nested branches, pass it to JSON Formatter or JSON Minifier, or convert flat record arrays into spreadsheets using JSON to CSV.",
      },
    ],
    relatedSlugs: ["json-formatter", "json-validator", "json-viewer", "json-to-csv"],
  },
  ...frontendCssTools,
  ...databaseSqlTools,
  ...gitDevopsTools,
  ...developerGeneratorsTools,
];

const TOOL_AUDIENCE_AND_LIMITATIONS: Record<
  DeveloperToolSlug,
  { audience: string; limitations: string }
> = {
  "json-formatter": {
    audience: "Backend/frontend developers, QA testers, and API learners reading API payloads or configs.",
    limitations: "Requires valid RFC 8259 JSON—comments, trailing commas, or single-quoted JS keys fail parsing.",
  },
  "json-validator": {
    audience: "Developers debugging malformed webhooks, config files, or LLM structured JSON replies.",
    limitations: "Checks syntax validity strictly rather than domain business rules or JSON Schema constraints.",
  },
  "json-minifier": {
    audience: "Engineers compressing inline JSON scripts, query fixtures, or single-line config values.",
    limitations: "Only strips structural whitespace outside strings; invalid JSON fails rather than force-compacting.",
  },
  "json-viewer": {
    audience: "Developers and analysts exploring deeply nested REST, GraphQL, or analytics responses.",
    limitations: "Large multi-megabyte files depend on active browser tab RAM; huge arrays paginate inside the tree.",
  },
  "json-to-csv": {
    audience: "Analysts, product teams, and engineers exporting JSON API arrays into Excel or Google Sheets.",
    limitations: "Expects an object or array of objects; arbitrary deeply nested arrays serialize as compact cell JSON strings.",
  },
  "csv-to-json": {
    audience: "Data engineers, students, and builders converting spreadsheet exports into structured JSON fixtures.",
    limitations: "Assumes the first row holds header column names; irregular files missing uniform headers need manual cleanup.",
  },
  "mock-json-generator": {
    audience: "Frontend, mobile, and QA engineers building paginated lists or form mocks before APIs ship.",
    limitations: "Uses varied synthetic pools capped at 500 records per browser run to keep preview rendering instant.",
  },
  "css-gradient-generator": {
    audience: "UI designers and web developers styling banners, cards, buttons, and subtle background washes.",
    limitations: "Generates single-gradient declarations plus solid fallback; multi-layered image-stack gradients require hand-merging.",
  },
  "color-palette-generator": {
    audience: "Product designers and solo builders picking cohesive 5-color brand or UI surface swatches.",
    limitations: "Computes mathematical HSL harmonies—always verify text/background readability inside Color Contrast Checker.",
  },
  "color-contrast-checker": {
    audience: "Frontend engineers, designers, and publishers auditing WCAG AA and AAA legibility compliance.",
    limitations: "Evaluates solid HEX foreground/background pairs; gradient or semi-transparent image overlays cannot be measured passively.",
  },
  "css-box-shadow-generator": {
    audience: "UI engineers tuning layered card elevation, focus rings, and recessed inset panels.",
    limitations: "Outputs standard CSS RGBA box-shadow rules; animated multi-layer shadows can impact scroll paint speed on low-end phones.",
  },
  "css-flexbox-playground": {
    audience: "Web learners and frontend builders testing flex alignment, wrapping, and spacing visually.",
    limitations: "Models single-container flex rules interactively; two-dimensional grid alignments belong in CSS Grid instead.",
  },
  "css-border-radius-generator": {
    audience: "Frontend developers and UI designers tuning avatars, cards, alert pills, and speech-bubble shapes.",
    limitations: "Outputs uniform clockwise border-radius rules (`px` or `%`), not dual-axis elliptical slash radii.",
  },
  "sql-formatter": {
    audience: "Backend developers and analysts making single-line ORM logs or complex joins readable.",
    limitations: "Lexical client-side formatter; exotic vendor procedural extensions (PL/SQL triggers) may need manual tweaking.",
  },
  "sql-query-validator": {
    audience: "Students and backend engineers catching unclosed quotes, broken brackets, or risky un-filtered mutations.",
    limitations: "Client-side structural syntax check only—it cannot inspect live PostgreSQL/MySQL tables, columns, or dialects.",
  },
  "sql-to-json-converter": {
    audience: "Developers converting SQL INSERT seed scripts or psql pipe tables into frontend JSON fixtures.",
    limitations: "Requires explicit column names on INSERT statements (`INSERT INTO table (col1, col2)`); omits schema-less positional inserts.",
  },
  "sql-insert-generator": {
    audience: "Backend engineers and QA testers turning JSON snapshots into escaped SQL INSERT seed scripts.",
    limitations: "Escapes values for standard SQL literals—always verify numeric precision and target table column constraints before executing.",
  },
  "database-schema-visualizer": {
    audience: "Developers, CS students, and founders sketching relational tables and FK relationships before migrations.",
    limitations: "Conceptual ER modeler outputting starter SQL DDL; does not generate database-specific migrations or indexes automatically.",
  },
  "sample-sql-data-generator": {
    audience: "Developers seeding staging PostgreSQL, MySQL, or SQLite tables without touching real user PII.",
    limitations: "Generates synthetic single-table INSERT rows (up to 200 per batch); relational foreign-key consistency across tables requires custom scripts.",
  },
  "gitignore-generator": {
    audience: "Software engineers initializing clean Next.js, Node, Python, Flutter, Java, or C++ repositories.",
    limitations: "Does not untrack files already committed in Git history—use `git rm --cached` on previously tracked artifacts.",
  },
  "git-command-explorer": {
    audience: "Students and working engineers quickly verifying safe undo, stash, branch, or reflog commands.",
    limitations: "Reference guide only—always check `git status` and active branch before running destructive flags like `--hard` or force pushes.",
  },
  "cron-expression-generator": {
    audience: "Backend and DevOps builders setting up Linux crontabs, GitHub Actions, or serverless schedules.",
    limitations: "Standard 5-field POSIX syntax only (no seconds field); schedule timezone depends on your host runtime (commonly UTC).",
  },
  "unix-timestamp-converter": {
    audience: "Developers decoding JWT claims, API logs, or database epoch columns between UTC and local clocks.",
    limitations: "Depends on valid 10-digit seconds or 13-digit milliseconds and ignores historical leap seconds per POSIX spec.",
  },
  "regex-tester": {
    audience: "Developers testing validation, slug parsing, and capture-group extraction patterns against sample logs.",
    limitations: "Executes via browser ECMAScript/V8 RegExp—Python/PCRE-specific syntax flags or lookbehinds may behave differently.",
  },
  "hash-generator": {
    audience: "Developers verifying UTF-8 string digests across SHA-1, SHA-256, and SHA-512 checksums locally.",
    limitations: "One-way Web Crypto checksums only (MD5 intentionally omitted); never store user passwords with fast raw SHA digests alone.",
  },
  "uuid-generator": {
    audience: "Developers, testers, and architects creating unique correlation IDs or test primary keys.",
    limitations: "Generates random RFC 4122 v4 UUIDs only—not time-ordered v7 IDs, and does not verify uniqueness against any live database.",
  },
  "env-formatter": {
    audience: "Engineers cleaning `.env.example` templates and escaping spaces or `#` comments safely.",
    limitations: "Best used on non-sensitive configuration templates—avoid pasting live production database passwords or private keys on shared devices.",
  },
  "random-data-generator": {
    audience: "QA testers, analysts, and frontend builders creating tabular JSON and CSV spreadsheet test fixtures.",
    limitations: "Built for flat tabular data up to 200 rows; choose Mock JSON Generator if you need nested objects or custom wrappers.",
  },
  "html-boilerplate-generator": {
    audience: "Web learners and prototypers starting clean, accessible HTML5 pages without copy-pasting old snippets.",
    limitations: "Outputs a single static HTML5 entry file without bundling frameworks, Open Graph tags, or CSS build steps.",
  },
  "css-boilerplate-generator": {
    audience: "Frontend developers setting up clean `:root` tokens, border-box resets, and responsive containers.",
    limitations: "Plain vanilla CSS starter foundation rather than a full UI component framework or utility library.",
  },
  "javascript-boilerplate-generator": {
    audience: "Web learners and prototypers scaffolding DOM-ready event handlers or lightweight ES modules.",
    limitations: "Targets modern browser DOM APIs directly without TypeScript type-checking or legacy IE/ES5 polyfills.",
  },
};

export const developerTools: DeveloperToolDefinition[] = rawDeveloperTools.map((tool) => ({
  ...tool,
  audience: tool.audience ?? TOOL_AUDIENCE_AND_LIMITATIONS[tool.slug]?.audience,
  limitations: tool.limitations ?? TOOL_AUDIENCE_AND_LIMITATIONS[tool.slug]?.limitations,
}));

export function getToolHref(tool: DeveloperToolDefinition): string {
  if (tool.categoryId === "json-data") {
    return `/developer-tools/${tool.slug}`;
  }
  return `/developer-tools/${tool.categoryId}/${tool.slug}`;
}

export function getDeveloperCategoryById(
  id: string
): DeveloperToolCategory | undefined {
  return developerToolCategories.find((cat) => cat.id === id);
}

export function getToolsByCategoryId(
  categoryId: string
): DeveloperToolDefinition[] {
  return developerTools.filter((tool) => tool.categoryId === categoryId);
}

export function getDeveloperToolBySlug(
  slug: string
): DeveloperToolDefinition | undefined {
  return developerTools.find((tool) => tool.slug === slug);
}

export function getRelatedDeveloperTools(
  tool: DeveloperToolDefinition
): DeveloperToolDefinition[] {
  return tool.relatedSlugs
    .map((slug) => getDeveloperToolBySlug(slug))
    .filter((item): item is DeveloperToolDefinition => Boolean(item));
}
