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
    seoTitle: ".gitignore Generator — Next.js, Node, Python & More",
    metaDescription:
      "Generate combined .gitignore files locally for React, Next.js, Node.js, Flutter, Python, Java, C++, VS Code, macOS, Windows, and Linux with download.",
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
    seoTitle: "Git Command Explorer — Syntax, Examples & Cheat Sheet",
    metaDescription:
      "Search and browse Git commands by workflow: initialization, cloning, branching, commits, merging, remotes, undoing changes, and troubleshooting.",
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
    seoTitle: "Cron Expression Generator — Readable 5-Field Schedules",
    metaDescription:
      "Build and validate 5-field Unix cron expressions visually. Includes common presets, plain-English schedule summaries, copy, and timezone caveats.",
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
    seoTitle: "Unix Timestamp Converter — Epoch Seconds & Milliseconds",
    metaDescription:
      "Convert Unix timestamps to readable UTC and local dates or turn ISO/picker dates back into Unix seconds and milliseconds locally in your browser.",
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
    seoTitle: "Regex Tester — JavaScript Regular Expressions & Flags",
    metaDescription:
      "Test JavaScript regular expressions locally with g/i/m/s/u flags, inline match highlights, capture group inspection, presets, and clear error explanations.",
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
    seoTitle: "SHA-256 & SHA-512 Hash Generator — Local Web Crypto",
    metaDescription:
      "Generate SHA-1, SHA-256, and SHA-512 digests locally in your browser using the Web Crypto API. One-way cryptographic hashing without server uploads.",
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
    ],
    relatedSlugs: [
      "uuid-generator",
      "env-formatter",
      "regex-tester",
    ],
  },
];
