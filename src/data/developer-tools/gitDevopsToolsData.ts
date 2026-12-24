import type { DeveloperToolDefinition } from "../developerTools";

export const gitDevopsTools: DeveloperToolDefinition[] = [
  {
    slug: "gitignore-generator",
    name: ".gitignore Generator",
    shortDescription:
      "Combine clean .gitignore rules for React, Next.js, Node.js, Flutter, Python, Java, C++, VS Code, and OS files.",
    h1: ".gitignore Generator",
    subtitle:
      "Select frameworks, languages, editors, and operating systems to assemble and download a clean .gitignore file.",
    seoTitle: ".gitignore Generator — Next.js & Python",
    metaDescription:
      "Generate clean, combined .gitignore files locally for React, Next.js, Node.js, Flutter, Python, Java, C++, VS Code, and OS files with download.",
    category: "Git & DevOps",
    categoryId: "git-devops",
    iconName: "gitBranch",
    keywords: ["gitignore generator", "nextjs gitignore", "node python gitignore"],
    placeholder: "",
    exampleInput: "",
    howItWorks: {
      heading: "Why Clean .gitignore Rules Matter",
      paragraphs: [
        "Committing build caches, node_modules, virtual environments, or local .env files bloats repository history and risks exposing configuration details. Checking your stack options here merges rules cleanly while deduplicating overlapping patterns like build/.",
        "Preview the full combined output immediately, copy it to your clipboard, or download it straight as a ready-to-drop .gitignore file.",
      ],
      steps: [
        "Toggle the frameworks, languages, editors, and operating systems used in your repo.",
        "Inspect the automatically combined and deduplicated rules.",
        "Click Copy Output or Download .gitignore.",
      ],
    },
    useCases: [
      "Bootstrap clean multi-stack repositories combining Next.js, Python scripts, VS Code, and macOS.",
      "Prevent accidental commits of .next, dist, node_modules, venv, or local .env files.",
      "Standardize ignore rules across contributors working on Windows, macOS, and Linux.",
    ],
    workedExample: {
      label: "Combined Next.js + VS Code + macOS deduplicated output",
      input: "Stacks: Next.js, VS Code, macOS",
      output: "# Next.js\n.next/\nout/\n# VS Code\n.vscode/*\n!.vscode/extensions.json\n# macOS\n.DS_Store",
    },
    faqs: [
      {
        question: "What if a file was already committed before I added it to .gitignore?",
        answer:
          "Git continues tracking already-committed files even after ignoring them. Run git rm --cached <file> to untrack it while keeping the file on disk.",
      },
      {
        question: "Should .vscode/ extensions or OS files like .DS_Store be ignored?",
        answer:
          "Ignoring OS files (.DS_Store, Thumbs.db) keeps noisy metadata out of team pull requests, while editor ignores can keep .vscode/extensions.json tracked if your team shares recommended extensions.",
      },
      {
        question: "Should package-lock.json or pnpm-lock.yaml go inside .gitignore?",
        answer:
          "No. For applications like Next.js or Node services, commit your lockfile so every teammate and CI build installs identical dependency versions.",
      },
    ],
    relatedSlugs: [
      "git-command-explorer",
      "env-formatter",
      "cron-expression-generator",
    ],
  },
  {
    slug: "git-command-explorer",
    name: "Git Command Explorer",
    shortDescription:
      "Browse, search, and copy essential Git commands across branching, commits, merging, remotes, and recovery.",
    h1: "Git Command Explorer",
    subtitle:
      "Search categorized Git commands with clear syntax, explanations, and practical examples ready to copy.",
    seoTitle: "Git Command Explorer — Syntax & Examples",
    metaDescription:
      "Search and browse essential Git commands by workflow: branching, commits, merging, remotes, undoing changes, and troubleshooting with copy.",
    category: "Git & DevOps",
    categoryId: "git-devops",
    iconName: "terminal",
    keywords: ["git command explorer", "git cheat sheet", "git commands examples"],
    placeholder: "",
    exampleInput: "",
    howItWorks: {
      heading: "Navigating Git Workflows Safely",
      paragraphs: [
        "Knowing the difference between git restore, git revert, and git reflog prevents accidental history loss when fixing mistakes. This explorer groups everyday Git commands by task rather than alphabetical flags so you can jump straight to branching, undoing staged files, or diagnosing commits.",
        "Filter by keyword or category pill and copy exact command examples directly into your terminal.",
      ],
      steps: [
        "Choose a workflow category such as Branching, Undoing Changes, or Troubleshooting.",
        "Or type keywords (for example revert, stash, shallow, branch) in the search input.",
        "Click Copy on any command card to copy the syntax or worked example.",
      ],
    },
    useCases: [
      "Look up non-destructive undo commands such as git restore or git revert before modifying history.",
      "Find exact syntax for shallow clones, stashing untracked files, or pruning stale remotes.",
      "Copy tested Git recovery commands cleanly during merge conflicts or detached HEAD fixes.",
    ],
    workedExample: {
      label: "Safely unstaging a file without discarding local working changes",
      input: "Goal: Unstage src/app/page.tsx after running git add",
      output: "git restore --staged src/app/page.tsx",
    },
    faqs: [
      {
        question: "When should I use git revert instead of git reset?",
        answer:
          "Use git revert on shared or pushed branches because it appends a new safe undo commit rather than rewriting commits collaborators already pulled.",
      },
      {
        question: "What does git reflog help fix?",
        answer:
          "git reflog tracks recent HEAD positions locally, making it the fastest way to recover commits after an unintended reset or deleted branch.",
      },
      {
        question: "How does git switch differ from git checkout?",
        answer:
          "Modern Git separates responsibilities: git switch creates and changes branches, while git restore discards or unstages file edits cleanly.",
      },
    ],
    relatedSlugs: [
      "gitignore-generator",
      "cron-expression-generator",
      "regex-tester",
    ],
  },
  {
    slug: "cron-expression-generator",
    name: "Cron Expression Generator",
    shortDescription:
      "Build 5-field cron schedules visually with presets, validation, and plain-English descriptions.",
    h1: "Cron Expression Generator",
    subtitle:
      "Configure minute, hour, day, month, and weekday fields with readable explanations and cron caveats.",
    seoTitle: "Cron Expression Generator — 5-Field Cron",
    metaDescription:
      "Build and validate 5-field POSIX cron schedules visually. Includes common presets, plain-English explanations, copy, and UTC timezone caveats.",
    category: "Git & DevOps",
    categoryId: "git-devops",
    iconName: "calendarClock",
    keywords: ["cron expression generator", "cron schedule explainer", "crontab generator"],
    placeholder: "",
    exampleInput: "",
    howItWorks: {
      heading: "Understanding 5-Field Standard Cron Syntax & Limits",
      paragraphs: [
        "Standard POSIX cron schedules consist of five space-separated fields: minute (0–59), hour (0–23), day of month (1–31), month (1–12), and weekday (0–7 where both 0 and 7 mean Sunday). Asterisks (*) act as wildcards matching every unit, while steps like */15 match every 15 intervals.",
        "Important limitation: standard 5-field cron does not include a seconds column (unlike 6-field Quartz/Spring schedulers), and execution timezone depends strictly on your host system or cloud platform (many CI runners and serverless schedulers default to UTC rather than your local browser timezone).",
      ],
      steps: [
        "Pick a common schedule preset or edit minute, hour, day, month, and weekday fields.",
        "Verify the live plain-English description and syntax check.",
        "Copy the 5-field expression into crontab, GitHub Actions, or your job scheduler.",
      ],
    },
    useCases: [
      "Verify weekday-only backup schedules before updating Vercel Cron, GitHub Actions, or Linux crontab.",
      "Translate existing cryptic 5-field strings like */15 9-17 * * 1-5 into readable English.",
      "Double-check step ranges and weekday indexing (0/7 = Sunday) before shipping scheduled jobs.",
    ],
    workedExample: {
      label: "Every 15 minutes during weekday business hours (UTC)",
      input: "Minute: */15 | Hour: 9-17 | Day: * | Month: * | Weekday: 1-5",
      output: "*/15 9-17 * * 1-5 — Every 15 minutes, between 09:00 and 17:59 UTC, Monday through Friday",
    },
    faqs: [
      {
        question: "Are cron schedules UTC or local time?",
        answer:
          "Cron expressions themselves do not carry a timezone. Server crontabs use the machine's configured clock, while cloud services like GitHub Actions and Vercel Cron run in UTC.",
      },
      {
        question: "What happens if both Day of Month and Weekday are specified?",
        answer:
          "In standard POSIX cron, specifying non-wildcard values for both Day of Month and Weekday runs the job when EITHER condition matches (logical OR), not only when both match.",
      },
      {
        question: "Why does standard cron have 5 fields instead of 6?",
        answer:
          "POSIX crontab and most cloud workflow schedulers use minute granularity (5 fields). Six- or seven-field cron strings add seconds or years for specific platforms like Quartz.",
      },
    ],
    relatedSlugs: [
      "unix-timestamp-converter",
      "git-command-explorer",
      "gitignore-generator",
    ],
  },
  {
    slug: "unix-timestamp-converter",
    name: "Unix Timestamp Converter",
    shortDescription:
      "Convert Unix epoch seconds or milliseconds to UTC and local dates—and convert dates back to timestamps.",
    h1: "Unix Timestamp Converter",
    subtitle:
      "Translate Unix epoch timestamps (seconds or milliseconds) cleanly between UTC, local time, and ISO dates.",
    seoTitle: "Unix Timestamp Converter — Epoch & Date",
    metaDescription:
      "Convert Unix epoch seconds or milliseconds into readable UTC and local dates, or convert ISO dates back into Unix timestamps in your browser.",
    category: "Git & DevOps",
    categoryId: "git-devops",
    iconName: "clock",
    keywords: ["unix timestamp converter", "epoch converter", "milliseconds to date"],
    placeholder: "1766572800",
    exampleInput: "1766572800",
    howItWorks: {
      heading: "Working With Unix Epoch Seconds vs. Milliseconds",
      paragraphs: [
        "Unix timestamps measure elapsed time since January 1, 1970 00:00:00 UTC (the Unix epoch), excluding leap seconds. Backend databases and JWT claims (exp, iat) usually store 10-digit seconds, while JavaScript's Date.now() returns 13-digit milliseconds.",
        "This converter auto-detects seconds vs. milliseconds (or lets you override manually) and shows both UTC ISO 8601 output and your local browser timezone side by side.",
      ],
      steps: [
        "Enter a numeric Unix timestamp in seconds or milliseconds (or click Use Current Time).",
        "Review UTC ISO, human UTC, and local timezone outputs.",
        "Use the bottom/side converter to turn any date string or picker selection back into Unix timestamps.",
      ],
    },
    useCases: [
      "Decode JWT exp/iat fields, webhook timestamps, or database created_at integers into readable UTC.",
      "Convert specific calendar dates back into Unix seconds for SQL range queries or API filters.",
      "Spot seconds-vs-milliseconds mismatches quickly when API timestamps render in 1970.",
    ],
    workedExample: {
      label: "10-digit Unix seconds converted to ISO 8601 UTC",
      input: "1766572800 (seconds)",
      output: "2025-12-24T10:40:00.000Z (UTC) · 1766572800000 (ms)",
    },
    faqs: [
      {
        question: "How can I tell if a timestamp is in seconds or milliseconds?",
        answer:
          "Modern dates in seconds are 10 digits (around 1.7 billion), whereas millisecond timestamps are 13 digits (around 1.7 trillion). Forgetting that 1000x factor places dates back in 1970.",
      },
      {
        question: "Why does local time differ from UTC time?",
        answer:
          "Unix timestamps themselves are timezone-neutral (always counted from UTC). Local displays shift the rendered hour using your browser's active system timezone.",
      },
      {
        question: "What happens before January 1, 1970?",
        answer:
          "Dates earlier than the Unix epoch are represented as negative integers counting backwards in seconds or milliseconds from 1970-01-01T00:00:00Z.",
      },
    ],
    relatedSlugs: [
      "cron-expression-generator",
      "uuid-generator",
      "mock-json-generator",
    ],
  },
  {
    slug: "regex-tester",
    name: "Regex Tester",
    shortDescription:
      "Test JavaScript regular expressions with flags, match highlights, capture groups, and common patterns.",
    h1: "JavaScript Regex Tester",
    subtitle:
      "Match patterns against sample text live, inspect capture groups, toggle flags, and debug regex syntax errors.",
    seoTitle: "Regex Tester — JavaScript Pattern Tool",
    metaDescription:
      "Test JavaScript regular expressions locally with g/i/m/s/u flags, highlighted matches, capture group inspection, presets, and clear error tips.",
    category: "Git & DevOps",
    categoryId: "git-devops",
    iconName: "regex",
    keywords: ["regex tester", "javascript regular expression", "regex capture groups"],
    placeholder: "Paste text to test against your pattern...",
    exampleInput:
      "Contact dev@example.com or support@maildemo.dev.\nOrder #ORD-1042 shipped on 2026-12-24; Order #ORD-1043 queued.",
    howItWorks: {
      heading: "Testing JavaScript RegExp & Capture Groups",
      paragraphs: [
        "Small escaping or flag mistakes turn working regular expressions brittle quickly. This tester executes native JavaScript RegExp locally, highlighting every match cleanly in the preview pane and listing captured group values alongside exact start/end indices.",
        "Zero-width matches (such as optional quantifiers under the global g flag) are guarded cleanly so empty matches advance instead of freezing your tab.",
      ],
      steps: [
        "Load a preset pattern or enter your regex pattern and select flags (g, i, m, s, u).",
        "Edit the test string below and inspect highlighted matches live.",
        "Review numbered capture groups and copy the regex literal when verified.",
      ],
    },
    useCases: [
      "Debug email, slug, semantic version, or ISO date extraction patterns against sample logs.",
      "Verify numbered capture groups before calling String.prototype.matchAll in JavaScript.",
      "Test case-insensitive (i) and multiline (m) anchors visually on realistic multi-line input.",
    ],
    workedExample: {
      label: "Extracting order ID prefixes with a capture group",
      input: "Pattern: #ORD-(\\d+) | Flags: g | Text: Order #ORD-1042 shipped",
      output: "1 match at index 6: '#ORD-1042' (Group 1: '1042')",
    },
    faqs: [
      {
        question: "Do I include surrounding slashes like /pattern/g in the pattern input?",
        answer:
          "Enter only the inner pattern inside the expression box and use the flag toggles (g, i, m, s, u) right next to it.",
      },
      {
        question: "Why does JavaScript regex behave slightly differently from Python or PCRE?",
        answer:
          "Each engine supports slightly different lookbehind, named group, and flag rules; this tester executes your pattern using the browser's exact V8/ECMAScript RegExp engine.",
      },
      {
        question: "How does the g (global) flag change matching behavior?",
        answer:
          "Without the g flag, JavaScript returns only the first match. Enabling g finds every match across the text and unlocks numbered capture inspection for all matches.",
      },
    ],
    relatedSlugs: [
      "git-command-explorer",
      "json-validator",
      "hash-generator",
    ],
  },
  {
    slug: "hash-generator",
    name: "Hash Generator",
    shortDescription:
      "Compute one-way SHA-1, SHA-256, and SHA-512 cryptographic digests locally via the Web Crypto API.",
    h1: "Cryptographic Hash Generator",
    subtitle:
      "Generate SHA-1, SHA-256, and SHA-512 hexadecimal digests locally using browser-native Web Crypto.",
    seoTitle: "SHA-256 & SHA-512 Hash Generator Online",
    metaDescription:
      "Compute one-way SHA-1, SHA-256, and SHA-512 digests locally using your browser's Web Crypto API. Checksums without transmitting sensitive text.",
    category: "Git & DevOps",
    categoryId: "git-devops",
    iconName: "hash",
    keywords: ["hash generator", "sha-256 generator", "sha-512 digest", "web crypto hash"],
    placeholder: "Enter text to compute SHA-1, SHA-256, and SHA-512 digests...",
    exampleInput: "Design The Thought — Browser-First Developer Toolkit",
    howItWorks: {
      heading: "How Cryptographic Hash Digests Work (And What They Are Not)",
      paragraphs: [
        "A cryptographic hash function converts arbitrary input text into a fixed-length hexadecimal fingerprint (digest). Changing even a single character alters the output completely, which makes SHA-256 and SHA-512 essential for verifying file integrity and content checksums.",
        "Hashes are strictly one-way digests—not encryption. You cannot decrypt a SHA-256 string back into its original text. Note also that MD5 is intentionally omitted here because browser Web Crypto APIs omit legacy broken algorithms and no external hashing dependency is added; for password hashing in real applications, always use purpose-built salted key derivation (Argon2, scrypt, or bcrypt) on a server rather than raw SHA digests.",
      ],
      steps: [
        "Type or paste UTF-8 text into the input panel.",
        "Click Compute Hashes (or edit text live) to generate SHA-1, SHA-256, and SHA-512 digests via crypto.subtle.digest.",
        "Copy the required hexadecimal digest.",
      ],
    },
    useCases: [
      "Verify webhook payload digests or cache-busting content fingerprints cleanly in the browser.",
      "Compare UTF-8 string checksums across SHA-1, SHA-256, and SHA-512 without sending text online.",
      "Demonstrate the avalanche effect where changing one character transforms the entire hex digest.",
    ],
    workedExample: {
      label: "Computing a deterministic SHA-256 digest of plain UTF-8 text",
      input: "hello",
      output: "SHA-256: 2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824",
    },
    faqs: [
      {
        question: "Why is MD5 not included?",
        answer:
          "The browser's built-in Web Crypto API supports SHA-1, SHA-256, SHA-384, and SHA-512 natively and intentionally excludes MD5 due to collision weaknesses.",
      },
      {
        question: "Should I use SHA-256 directly to store user passwords?",
        answer:
          "No. Fast raw hashes like SHA-256 are vulnerable to GPU brute-forcing. Real password storage requires slow, per-user salted algorithms such as Argon2id, bcrypt, or PBKDF2/scrypt.",
      },
      {
        question: "Can a SHA-256 hash be reversed back into the original text?",
        answer:
          "No. Cryptographic hashes are one-way digests—the same input always produces the exact same digest, but you cannot decode the digest back into arbitrary input.",
      },
    ],
    relatedSlugs: [
      "uuid-generator",
      "env-formatter",
      "regex-tester",
    ],
  },
];
