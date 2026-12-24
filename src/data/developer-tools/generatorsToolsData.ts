import type { DeveloperToolDefinition } from "../developerTools";

export const developerGeneratorsTools: DeveloperToolDefinition[] = [
  {
    slug: "uuid-generator",
    name: "UUID Generator",
    shortDescription:
      "Generate single or bulk RFC 4122 UUID v4 identifiers via browser crypto APIs with format toggles.",
    h1: "UUID v4 Generator",
    subtitle:
      "Create cryptographically random UUID v4 strings in bulk with uppercase, hyphenless, and one-click copy options.",
    seoTitle: "UUID Generator (v4) — Bulk Random UUIDs",
    metaDescription:
      "Generate single or batch RFC 4122 UUID v4 IDs locally with crypto.randomUUID(). Toggle uppercase or hyphens and copy individual or all UUIDs.",
    category: "Developer Generators",
    categoryId: "generators",
    iconName: "keyRound",
    keywords: ["uuid generator", "uuid v4", "random guid generator", "bulk uuid"],
    placeholder: "",
    exampleInput: "",
    howItWorks: {
      heading: "How Cryptographic UUID v4 Identifiers Work",
      paragraphs: [
        "Version 4 Universally Unique Identifiers (UUIDs) pack 122 random bits alongside standard RFC 4122 version and variant markers into a 36-character string like 550e8400-e29b-41d4-a716-446655440000. Using crypto.randomUUID() draws entropy directly from your operating system's cryptographic generator rather than predictable Math.random() calls.",
        "Generate 1 to 100 identifiers at once, toggle uppercase or hyphenless compact strings, and copy any row individually or copy the whole batch.",
      ],
      steps: [
        "Set the count of UUIDs (1–100) and toggle Uppercase or Hyphens as needed.",
        "Click Regenerate anytime for fresh cryptographic IDs.",
        "Copy individual lines or click Copy All.",
      ],
    },
    useCases: [
      "Create unique correlation IDs, test database primary keys, or fixture record IDs locally.",
      "Generate uppercase or hyphenless compact 32-character hex strings for legacy integrations.",
      "Batch-create 10–100 collision-free IDs in one click for API load or seed scripts.",
    ],
    workedExample: {
      label: "Generating formatted UUID v4 strings with optional uppercase",
      input: "Version: v4 | Count: 1 | Hyphens: On",
      output: "f47ac10b-58cc-4372-a567-0e02b2c3d479",
    },
    faqs: [
      {
        question: "What is the chance of two generated UUID v4 IDs colliding?",
        answer:
          "With 122 bits of cryptographic randomness, accidental collisions across practical software systems are astronomically improbable.",
      },
      {
        question: "Does this store or log generated UUIDs anywhere?",
        answer:
          "No. IDs are produced directly in your browser tab via window.crypto and disappear as soon as you clear or leave the page.",
      },
      {
        question: "When should I remove hyphens from a UUID?",
        answer:
          "Some compact log formats or URL query tokens expect 32-character hex strings without dashes; turning Hyphens off strips them while keeping the exact 128-bit value.",
      },
    ],
    relatedSlugs: [
      "hash-generator",
      "random-data-generator",
      "mock-json-generator",
    ],
  },
  {
    slug: "env-formatter",
    name: "Environment Variable Formatter",
    shortDescription:
      "Normalize key-value pairs or imported .env text with safe quoting for spaces/special characters and .env download.",
    h1: "Environment Variable Formatter",
    subtitle:
      "Clean up .env files, quote spaces and '#' safely, optionally sort keys, and download formatted output.",
    seoTitle: "Environment Variable Formatter — .env",
    metaDescription:
      "Normalize and clean .env environment variable files locally. Safely quotes spaces and # comments, sorts keys alphabetically, and downloads .env.",
    category: "Developer Generators",
    categoryId: "generators",
    iconName: "sliders",
    keywords: ["env formatter", "dotenv cleaner", "environment variables generator"],
    placeholder: "NEXT_PUBLIC_SITE_NAME=Design The Thought\nPORT=3000",
    exampleInput:
      "# Example non-sensitive local configuration\nNEXT_PUBLIC_APP_NAME=Design The Thought\nNEXT_PUBLIC_BASE_URL=http://localhost:3000\nLOG_LEVEL=info\nGREETING_BANNER=Hello # Developer Toolkit",
    howItWorks: {
      heading: "Formatting Safe .env Key-Value Pairs",
      paragraphs: [
        "Hand-edited .env files quickly pick up inconsistent spacing, stripped export prefixes, or unquoted '#' characters that dotenv parsers treat as inline comments. Importing your pairs here normalizes key names, strips wrapping quotes cleanly, and re-quotes only values containing spaces, hashes, or special characters.",
        "Security reminder: never paste real production API keys, database passwords, or private tokens into shared devices, screen shares, or untrusted browser sessions.",
      ],
      steps: [
        "Add key-value rows manually or import existing .env text.",
        "Optionally sort keys alphabetically, then click Format .env.",
        "Copy the clean .env block or download it as a .env.example / .env file.",
      ],
    },
    useCases: [
      "Clean up and alphabetize .env.example templates before committing new config flags.",
      "Wrap values containing spaces or '#' symbols safely so dotenv parsers read the full string.",
      "Convert pasted shell export statements into standardized KEY=VALUE pairs.",
    ],
    workedExample: {
      label: "Safely quoting values with spaces and hash characters",
      input: "SITE_NAME=Design The Thought\nNOTE=Build #1",
      output: 'SITE_NAME="Design The Thought"\nNOTE="Build #1"',
    },
    faqs: [
      {
        question: "Why does a value containing '#' need quotes in .env files?",
        answer:
          "Many dotenv parsers treat an unquoted '#' as the start of an inline comment, truncating the rest of your value unless wrapped in quotes.",
      },
      {
        question: "Should I paste real production secrets here?",
        answer:
          "Even though this tool runs purely in browser memory and saves nothing to servers or localStorage, best practice is always to format template (.env.example) keys here and fill real secrets directly in your local terminal or vault.",
      },
      {
        question: "Does importing preserve uppercase environment key conventions?",
        answer:
          "Yes. Keys normalize cleanly while letting you sort lines alphabetically for easier diffing in code reviews.",
      },
    ],
    relatedSlugs: [
      "gitignore-generator",
      "hash-generator",
      "uuid-generator",
    ],
  },
  {
    slug: "random-data-generator",
    name: "Random Data Generator",
    shortDescription:
      "Select fields (names, emails, phones, numbers, dates, addresses, booleans) and export JSON or CSV locally.",
    h1: "Random Test Data Generator",
    subtitle:
      "Build custom tabular or JSON test fixtures visually with field checkboxes, custom names, and JSON/CSV export.",
    seoTitle: "Random Data Generator — Sample JSON/CSV",
    metaDescription:
      "Generate varied test names, emails, phones, numbers, dates, addresses, and booleans locally in your browser. Export fixtures as JSON or CSV.",
    category: "Developer Generators",
    categoryId: "generators",
    iconName: "sparkles",
    keywords: ["random data generator", "test data generator", "export json csv sample data"],
    placeholder: "",
    exampleInput: "",
    howItWorks: {
      heading: "Visual Test Data Generation Without Writing Schemas",
      paragraphs: [
        "Unlike the raw code schema editor in Mock JSON Generator, this visual builder lets you pick fields with checkboxes, rename columns inline, choose how many records to generate, and switch cleanly between JSON and CSV output tabs.",
        "All records generate offline using the browser's cryptographic random API across varied name, location, address, and numeric pools.",
      ],
      steps: [
        "Toggle which sample fields to include and customize column names if needed.",
        "Choose record count (1–200) and click Generate Data.",
        "Switch between JSON and CSV previews to copy or download either format.",
      ],
    },
    useCases: [
      "Generate spreadsheet-ready CSV QA test imports without writing custom scripts or schemas.",
      "Quickly rename flat fixture columns (such as full_name or signup_date) to match database fields.",
      "Create consistent JSON and CSV pairs from one generated dataset for import/export testing.",
    ],
    workedExample: {
      label: "Selecting 3 fields exported simultaneously as JSON or CSV",
      input: "Fields: name, email, active | Records: 1",
      output: '[{"name":"Jordan Hayes","email":"jordan.hayes@example.com","active":true}]',
    },
    faqs: [
      {
        question: "Can I export the exact same generated dataset as both JSON and CSV?",
        answer:
          "Yes. Generating creates both the structured JSON array and RFC 4180 CSV representation from the identical batch of generated rows.",
      },
      {
        question: "When should I use Mock JSON Generator instead?",
        answer:
          "Use Mock JSON Generator when you want deeply nested JSON objects, sub-arrays, or typed API response wrappers; use Random Data Generator for quick flat test tables and CSV spreadsheets.",
      },
      {
        question: "Do generated phone numbers or emails belong to real users?",
        answer:
          "No. Phone numbers use synthetic 555 test prefixes and emails use reserved demo domains such as example.com.",
      },
    ],
    relatedSlugs: [
      "mock-json-generator",
      "json-to-csv",
      "uuid-generator",
    ],
  },
  {
    slug: "html-boilerplate-generator",
    name: "HTML Boilerplate Generator",
    shortDescription:
      "Generate a clean semantic HTML5 starter template with title, meta description, viewport, CSS, and JS tags.",
    h1: "HTML5 Boilerplate Generator",
    subtitle:
      "Configure page title, language, meta description, viewport, stylesheet/script links, and download index.html.",
    seoTitle: "HTML Boilerplate Generator — HTML5 Code",
    metaDescription:
      "Generate a clean, semantic HTML5 starter file locally with configurable language, viewport, meta description, deferred script, and CSS links.",
    category: "Developer Generators",
    categoryId: "generators",
    iconName: "code2",
    keywords: ["html boilerplate generator", "html5 starter template", "index.html template"],
    placeholder: "",
    exampleInput: "",
    howItWorks: {
      heading: "Essential Tags in Modern HTML5 Starters",
      paragraphs: [
        "Every clean web page starts with <!DOCTYPE html> for standards-mode rendering, UTF-8 character encoding, and a responsive viewport meta tag so mobile screens avoid zoomed desktop layouts.",
        "Toggle optional external stylesheet links, deferred script tags, and semantic <header>/<main>/<footer> landmarks, then copy or download index.html ready to edit.",
      ],
      steps: [
        "Fill in your page title, language code (such as en), and optional meta description.",
        "Toggle viewport meta, CSS stylesheet link, deferred script tag, and semantic landmarks.",
        "Copy the markup or click Download index.html.",
      ],
    },
    useCases: [
      "Spin up a standards-mode HTML5 document for CodePen prototypes, static pages, or workshops.",
      "Ensure UTF-8 encoding, mobile viewport settings, and accessible landmark elements are present.",
      "Download a clean index.html paired with external styles.css and deferred main.js references.",
    ],
    workedExample: {
      label: "Minimal accessible HTML5 head block",
      input: "Lang: en | Title: Starter App | Viewport: On | Defer JS: On",
      output: '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8" />\n  <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n  <title>Starter App</title>\n</head>',
    },
    faqs: [
      {
        question: "Why does the generated script tag include defer?",
        answer:
          "Adding defer inside <head> lets the browser download the JavaScript file in parallel without blocking HTML parsing, executing right before DOMContentLoaded.",
      },
      {
        question: "Can I omit unused stylesheet or script links?",
        answer:
          "Yes. Uncheck either option to produce a single standalone HTML file.",
      },
      {
        question: "Why should the html element always specify a lang attribute?",
        answer:
          "Declaring lang=\"en\" (or your page language) helps screen readers pick accurate pronunciation profiles and helps search engines classify page language.",
      },
    ],
    relatedSlugs: [
      "css-boilerplate-generator",
      "javascript-boilerplate-generator",
      "css-flexbox-playground",
    ],
  },
  {
    slug: "css-boilerplate-generator",
    name: "CSS Boilerplate Generator",
    shortDescription:
      "Create a modular starter stylesheet with box-sizing reset, custom properties, typography, and responsive grids.",
    h1: "CSS Boilerplate Generator",
    subtitle:
      "Select modern CSS reset, :root variables, base typography, container helpers, and reduced-motion rules.",
    seoTitle: "CSS Boilerplate Generator — Starter CSS",
    metaDescription:
      "Create a modular starter stylesheet locally with box-sizing reset, :root CSS variables, typography, containers, and reduced-motion accessibility.",
    category: "Developer Generators",
    categoryId: "generators",
    iconName: "fileCode",
    keywords: ["css boilerplate generator", "modern css reset", "css starter template"],
    placeholder: "",
    exampleInput: "",
    howItWorks: {
      heading: "Building a Lightweight CSS Foundation",
      paragraphs: [
        "Instead of importing heavy legacy CSS resets, most modern projects only need border-box sizing, zeroed body margin, responsive media blocks, accessible reduced-motion handling, and a few clean custom properties in :root.",
        "Select only the sections you actually want so your starter styles.css stays small, readable, and easy to customize.",
      ],
      steps: [
        "Check or uncheck stylesheet modules (Reset, Custom Properties, Typography, Container, Responsive Grid).",
        "Preview the live assembled CSS.",
        "Copy the snippet or download styles.css.",
      ],
    },
    useCases: [
      "Start vanilla HTML projects with a lean, zero-dependency stylesheet instead of legacy resets.",
      "Include accessible reduced-motion defaults and responsive image max-width rules automatically.",
      "Bootstrap consistent :root design tokens and centered container widths in seconds.",
    ],
    workedExample: {
      label: "Modern border-box reset and responsive media rule",
      input: "Selected: Box-Sizing Reset + Responsive Media",
      output: "*, *::before, *::after {\n  box-sizing: border-box;\n}\nimg, picture, svg {\n  display: block;\n  max-width: 100%;\n}",
    },
    faqs: [
      {
        question: "Why include @media (prefers-reduced-motion: reduce)?",
        answer:
          "Respecting reduced-motion preferences disables unnecessary transitions and animations automatically for visitors who experience motion discomfort.",
      },
      {
        question: "What does box-sizing: border-box fix?",
        answer:
          "It includes padding and borders inside an element's declared width and height so responsive columns do not unexpectedly overflow containers.",
      },
      {
        question: "Does this boilerplate rely on any CSS preprocessor like Sass?",
        answer:
          "No. Everything uses native CSS custom properties (:root variables) and standard CSS rules that run directly in every modern browser.",
      },
    ],
    relatedSlugs: [
      "html-boilerplate-generator",
      "javascript-boilerplate-generator",
      "css-flexbox-playground",
    ],
  },
  {
    slug: "javascript-boilerplate-generator",
    name: "JavaScript Boilerplate Generator",
    shortDescription:
      "Generate a clean JS starter with optional strict mode, DOMContentLoaded, helpers, and event listeners.",
    h1: "JavaScript Boilerplate Generator",
    subtitle:
      "Customize strict mode or ES modules, DOM-ready listeners, utility helpers, and download starter main.js.",
    seoTitle: "JavaScript Boilerplate Generator — JS",
    metaDescription:
      "Generate clean starter JavaScript templates locally with optional strict mode or ES modules, DOMContentLoaded handlers, helpers, and main.js save.",
    category: "Developer Generators",
    categoryId: "generators",
    iconName: "fileCode2",
    keywords: ["javascript boilerplate generator", "js starter template", "domcontentloaded template"],
    placeholder: "",
    exampleInput: "",
    howItWorks: {
      heading: "Clean Structure for Modern Browser JavaScript",
      paragraphs: [
        "Attaching event listeners cleanly inside DOMContentLoaded prevents null-element bugs when scripts run before body nodes finish parsing, while small utilities like debounce avoid firing expensive handlers on every keystroke.",
        "Switch between classic script mode ('use strict') and ES module exports depending on how your HTML loads the script.",
      ],
      steps: [
        "Toggle Strict Mode, DOMContentLoaded wrapper, reusable helpers, event listener, or ES module export.",
        "Preview the clean JavaScript output.",
        "Copy the code or click Download main.js.",
      ],
    },
    useCases: [
      "Scaffold lightweight interactive scripts for landing pages without spinning up a bundler.",
      "Include clean debounce helpers and DOMContentLoaded guards when wiring form or filter inputs.",
      "Toggle cleanly between classic script tags and ES module (<script type=\"module\">) starters.",
    ],
    workedExample: {
      label: "DOM-ready initialization block with strict mode",
      input: "Options: Strict Mode + DOMContentLoaded",
      output: "'use strict';\n\ndocument.addEventListener('DOMContentLoaded', () => {\n  // Initialize UI handlers safely\n});",
    },
    faqs: [
      {
        question: "Why does Strict Mode disappear when ES Module Exports is enabled?",
        answer:
          "ECMAScript modules (<script type='module'>) automatically run in strict mode by default, so adding 'use strict' would be redundant.",
      },
      {
        question: "Do I still need DOMContentLoaded if my script tag has defer?",
        answer:
          "Deferred scripts execute after HTML parsing finishes, though keeping DOMContentLoaded makes starter templates safe regardless of how someone embeds them.",
      },
      {
        question: "Are the generated helpers framework-free?",
        answer:
          "Yes. All generated templates use standard browser DOM APIs and vanilla JavaScript with zero external libraries required.",
      },
    ],
    relatedSlugs: [
      "html-boilerplate-generator",
      "css-boilerplate-generator",
      "regex-tester",
    ],
  },
];
