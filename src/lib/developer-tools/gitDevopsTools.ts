export interface GitignoreTemplate {
  id: string;
  label: string;
  category: "Framework" | "Language" | "Editor" | "OS";
  lines: string[];
}

export const GITIGNORE_TEMPLATES: GitignoreTemplate[] = [
  {
    id: "nodejs",
    label: "Node.js",
    category: "Framework",
    lines: [
      "# Node.js",
      "node_modules/",
      "npm-debug.log*",
      "yarn-debug.log*",
      "yarn-error.log*",
      "pnpm-debug.log*",
      ".env",
      ".env.local",
      "dist/",
    ],
  },
  {
    id: "react",
    label: "React",
    category: "Framework",
    lines: ["# React", "build/", ".eslintcache", ".env.development.local", ".env.production.local"],
  },
  {
    id: "nextjs",
    label: "Next.js",
    category: "Framework",
    lines: ["# Next.js", ".next/", "out/", "next-env.d.ts", ".vercel"],
  },
  {
    id: "flutter",
    label: "Flutter",
    category: "Framework",
    lines: [
      "# Flutter / Dart",
      ".dart_tool/",
      ".flutter-plugins",
      ".flutter-plugins-dependencies",
      ".packages",
      "build/",
    ],
  },
  {
    id: "python",
    label: "Python",
    category: "Language",
    lines: [
      "# Python",
      "__pycache__/",
      "*.py[cod]",
      ".venv/",
      "venv/",
      ".pytest_cache/",
      "*.egg-info/",
    ],
  },
  {
    id: "java",
    label: "Java",
    category: "Language",
    lines: ["# Java", "*.class", "*.jar", "*.war", "target/", ".gradle/", "build/"],
  },
  {
    id: "cpp",
    label: "C++",
    category: "Language",
    lines: ["# C / C++", "*.o", "*.obj", "*.out", "*.exe", "cmake-build-*/"],
  },
  {
    id: "vscode",
    label: "VS Code",
    category: "Editor",
    lines: ["# VS Code", ".vscode/*", "!.vscode/extensions.json", "*.code-workspace"],
  },
  {
    id: "macos",
    label: "macOS",
    category: "OS",
    lines: ["# macOS", ".DS_Store", ".AppleDouble", ".LSOverride"],
  },
  {
    id: "windows",
    label: "Windows",
    category: "OS",
    lines: ["# Windows", "Thumbs.db", "ehthumbs.db", "Desktop.ini"],
  },
  {
    id: "linux",
    label: "Linux",
    category: "OS",
    lines: ["# Linux", "*~", ".directory"],
  },
];

export function buildGitignoreContent(selectedIds: string[]): string {
  const seenRules = new Set<string>();
  const sections: string[] = [];

  for (const id of selectedIds) {
    const tpl = GITIGNORE_TEMPLATES.find((t) => t.id === id);
    if (!tpl) continue;

    const sectionLines: string[] = [];
    for (const line of tpl.lines) {
      if (line.startsWith("#")) {
        sectionLines.push(line);
      } else if (!seenRules.has(line)) {
        seenRules.add(line);
        sectionLines.push(line);
      }
    }

    if (sectionLines.some((l) => !l.startsWith("#"))) {
      sections.push(sectionLines.join("\n"));
    }
  }

  return sections.join("\n\n");
}

export interface GitCommandEntry {
  id: string;
  category:
    | "Initialization"
    | "Cloning"
    | "Branching"
    | "Commits"
    | "Merging"
    | "Remotes"
    | "Undoing Changes"
    | "Troubleshooting";
  command: string;
  syntax: string;
  description: string;
  example: string;
}

export const GIT_COMMANDS: GitCommandEntry[] = [
  {
    id: "git-init",
    category: "Initialization",
    command: "git init",
    syntax: "git init [directory]",
    description: "Creates a new empty Git repository inside the current folder or target directory.",
    example: "git init my-project",
  },
  {
    id: "git-status",
    category: "Initialization",
    command: "git status",
    syntax: "git status [-s]",
    description: "Displays current branch, staged files, modified files, and untracked items.",
    example: "git status -s",
  },
  {
    id: "git-clone",
    category: "Cloning",
    command: "git clone",
    syntax: "git clone <repository-url> [folder]",
    description: "Downloads a remote repository with its full commit history onto your machine.",
    example: "git clone https://github.com/org/app.git",
  },
  {
    id: "git-clone-shallow",
    category: "Cloning",
    command: "git clone --depth 1",
    syntax: "git clone --depth <n> <url>",
    description: "Performs a shallow clone fetching only the latest N commits to save bandwidth.",
    example: "git clone --depth 1 https://github.com/org/app.git",
  },
  {
    id: "git-branch",
    category: "Branching",
    command: "git switch -c",
    syntax: "git switch -c <branch-name>",
    description: "Creates a new branch and immediately switches your working tree onto it.",
    example: "git switch -c feature/auth-flow",
  },
  {
    id: "git-branch-list",
    category: "Branching",
    command: "git branch -a",
    syntax: "git branch [-a | -d <branch>]",
    description: "Lists local and remote-tracking branches, or deletes a merged local branch.",
    example: "git branch -d feature/old-fix",
  },
  {
    id: "git-add-commit",
    category: "Commits",
    command: "git add & git commit",
    syntax: 'git add <paths> && git commit -m "<message>"',
    description: "Stages updated files into the index and records a snapshot commit with a message.",
    example: 'git add src/ && git commit -m "Add form validation"',
  },
  {
    id: "git-commit-amend",
    category: "Commits",
    command: "git commit --amend",
    syntax: "git commit --amend [--no-edit]",
    description: "Updates the most recent unpushed commit message or adds forgotten staged changes.",
    example: 'git commit --amend -m "Fix header spacing"',
  },
  {
    id: "git-merge",
    category: "Merging",
    command: "git merge",
    syntax: "git merge <source-branch>",
    description: "Integrates commit history from another branch into your currently checked-out branch.",
    example: "git merge feature/developer-tools",
  },
  {
    id: "git-rebase",
    category: "Merging",
    command: "git rebase",
    syntax: "git rebase <base-branch>",
    description: "Replays local branch commits on top of the latest base branch for linear history.",
    example: "git rebase main",
  },
  {
    id: "git-remote",
    category: "Remotes",
    command: "git remote -v",
    syntax: "git remote [-v | add <name> <url>]",
    description: "Lists configured remote URLs or connects your local repository to a remote host.",
    example: "git remote add origin https://github.com/org/repo.git",
  },
  {
    id: "git-push",
    category: "Remotes",
    command: "git push -u",
    syntax: "git push -u <remote> <branch>",
    description: "Uploads local branch commits to the remote repository and tracks upstream.",
    example: "git push -u origin main",
  },
  {
    id: "git-restore",
    category: "Undoing Changes",
    command: "git restore",
    syntax: "git restore [--staged] <file>",
    description: "Discards unstaged working edits or moves staged files back out of the staging area.",
    example: "git restore --staged package.json",
  },
  {
    id: "git-revert",
    category: "Undoing Changes",
    command: "git revert",
    syntax: "git revert <commit-hash>",
    description: "Safely creates a new inverse commit that undoes a past commit without rewriting shared history.",
    example: "git revert a1b2c3d",
  },
  {
    id: "git-log-reflog",
    category: "Troubleshooting",
    command: "git reflog",
    syntax: "git reflog [-n <count>]",
    description: "Shows recent HEAD movements so you can recover commits after accidental resets or branch deletes.",
    example: "git reflog -n 15",
  },
  {
    id: "git-diff",
    category: "Troubleshooting",
    command: "git diff --staged",
    syntax: "git diff [--staged] [path]",
    description: "Inspects line-by-line edits waiting in the staging area before committing.",
    example: "git diff --staged src/",
  },
];

export interface CronParts {
  minute: string;
  hour: string;
  dayOfMonth: string;
  month: string;
  dayOfWeek: string;
}

export const CRON_PRESETS: Array<{ label: string; parts: CronParts }> = [
  {
    label: "Every minute",
    parts: { minute: "*", hour: "*", dayOfMonth: "*", month: "*", dayOfWeek: "*" },
  },
  {
    label: "Every 15 minutes",
    parts: { minute: "*/15", hour: "*", dayOfMonth: "*", month: "*", dayOfWeek: "*" },
  },
  {
    label: "Hourly (top of hour)",
    parts: { minute: "0", hour: "*", dayOfMonth: "*", month: "*", dayOfWeek: "*" },
  },
  {
    label: "Daily at 09:00",
    parts: { minute: "0", hour: "9", dayOfMonth: "*", month: "*", dayOfWeek: "*" },
  },
  {
    label: "Weekdays at 08:30",
    parts: { minute: "30", hour: "8", dayOfMonth: "*", month: "*", dayOfWeek: "1-5" },
  },
  {
    label: "Weekly (Sunday midnight)",
    parts: { minute: "0", hour: "0", dayOfMonth: "*", month: "*", dayOfWeek: "0" },
  },
  {
    label: "Monthly (1st at 00:00)",
    parts: { minute: "0", hour: "0", dayOfMonth: "1", month: "*", dayOfWeek: "*" },
  },
];

const WEEKDAY_NAMES: Record<string, string> = {
  "0": "Sunday",
  "1": "Monday",
  "2": "Tuesday",
  "3": "Wednesday",
  "4": "Thursday",
  "5": "Friday",
  "6": "Saturday",
  "7": "Sunday",
};

const MONTH_NAMES: Record<string, string> = {
  "1": "January", "2": "February", "3": "March", "4": "April",
  "5": "May", "6": "June", "7": "July", "8": "August",
  "9": "September", "10": "October", "11": "November", "12": "December",
};

function isValidCronField(field: string, min: number, max: number): boolean {
  const clean = field.trim();
  if (!clean) return false;
  if (clean === "*") return true;
  return clean.split(",").every((part) => {
    const stepParts = part.split("/");
    if (stepParts.length > 2) return false;
    const [rangePart, stepPart] = stepParts;
    if (stepPart !== undefined) {
      const stepNum = Number(stepPart);
      if (!Number.isInteger(stepNum) || stepNum < 1) return false;
    }
    if (rangePart === "*") return true;
    const rangeBounds = rangePart.split("-");
    if (rangeBounds.length > 2) return false;
    return rangeBounds.every((numStr) => {
      const num = Number(numStr);
      return Number.isInteger(num) && num >= min && num <= max;
    });
  });
}

export function evaluateCronParts(parts: CronParts): {
  valid: boolean;
  expression: string;
  description: string;
  error?: string;
} {
  const expression = `${parts.minute.trim()} ${parts.hour.trim()} ${parts.dayOfMonth.trim()} ${parts.month.trim()} ${parts.dayOfWeek.trim()}`;

  if (!isValidCronField(parts.minute, 0, 59)) {
    return { valid: false, expression, description: "", error: "Minute field must use values 0–59, '*', ranges, or steps." };
  }
  if (!isValidCronField(parts.hour, 0, 23)) {
    return { valid: false, expression, description: "", error: "Hour field must use values 0–23, '*', ranges, or steps." };
  }
  if (!isValidCronField(parts.dayOfMonth, 1, 31)) {
    return { valid: false, expression, description: "", error: "Day of month must use values 1–31, '*', ranges, or steps." };
  }
  if (!isValidCronField(parts.month, 1, 12)) {
    return { valid: false, expression, description: "", error: "Month field must use values 1–12, '*', ranges, or steps." };
  }
  if (!isValidCronField(parts.dayOfWeek, 0, 7)) {
    return { valid: false, expression, description: "", error: "Weekday field must use values 0–7 (0 and 7 = Sunday), '*', ranges, or steps." };
  }

  const m = parts.minute.trim();
  const h = parts.hour.trim();
  const dom = parts.dayOfMonth.trim();
  const mon = parts.month.trim();
  const dow = parts.dayOfWeek.trim();

  const segments: string[] = [];

  if (m === "*" && h === "*") {
    segments.push("Runs every minute");
  } else if (m.startsWith("*/") && h === "*") {
    segments.push(`Runs every ${m.slice(2)} minutes`);
  } else if (h === "*") {
    segments.push(`Runs at minute ${m} past every hour`);
  } else if (h.startsWith("*/")) {
    segments.push(`Runs at minute ${m} every ${h.slice(2)} hours`);
  } else if (/^\d+$/.test(h) && /^\d+$/.test(m)) {
    segments.push(`Runs at ${h.padStart(2, "0")}:${m.padStart(2, "0")}`);
  } else {
    segments.push(`Runs at minute ${m}, hour ${h}`);
  }

  if (dom !== "*") {
    segments.push(`on day ${dom} of the month`);
  }
  if (mon !== "*") {
    const monLabel = MONTH_NAMES[mon] || `month ${mon}`;
    segments.push(`in ${monLabel}`);
  }
  if (dow !== "*") {
    const dowLabel =
      dow === "1-5"
        ? "Monday through Friday"
        : dow === "0,6" || dow === "6,0"
          ? "weekends"
          : WEEKDAY_NAMES[dow] || `weekday ${dow}`;
    segments.push(`on ${dowLabel}`);
  }

  return {
    valid: true,
    expression,
    description: segments.join(" ") + ".",
  };
}

export function convertUnixTimestamp(
  rawInput: string,
  unit: "auto" | "seconds" | "milliseconds"
):
  | {
      ok: true;
      seconds: number;
      milliseconds: number;
      utcIso: string;
      utcReadable: string;
      localReadable: string;
    }
  | { ok: false; message: string } {
  const trimmed = rawInput.trim();
  if (!trimmed || !/^-?\d+(\.\d+)?$/.test(trimmed)) {
    return {
      ok: false,
      message: "Enter a valid numeric Unix timestamp (for example 1766572800 or 1766572800000).",
    };
  }

  const num = Number(trimmed);
  if (!Number.isFinite(num)) {
    return { ok: false, message: "Timestamp value is out of JavaScript number range." };
  }

  const resolvedUnit =
    unit === "auto"
      ? Math.abs(num) >= 1e11
        ? "milliseconds"
        : "seconds"
      : unit;

  const ms = resolvedUnit === "seconds" ? Math.round(num * 1000) : Math.round(num);
  const date = new Date(ms);

  if (Number.isNaN(date.getTime())) {
    return { ok: false, message: "Timestamp falls outside valid JavaScript Date bounds (±8,640,000,000,000,000 ms)." };
  }

  return {
    ok: true,
    seconds: Math.floor(ms / 1000),
    milliseconds: ms,
    utcIso: date.toISOString(),
    utcReadable: date.toUTCString(),
    localReadable: date.toLocaleString("en-US", {
      dateStyle: "medium",
      timeStyle: "long",
    }),
  };
}

export function convertDateStringToUnix(rawDate: string):
  | {
      ok: true;
      seconds: number;
      milliseconds: number;
      utcIso: string;
    }
  | { ok: false; message: string } {
  const trimmed = rawDate.trim();
  if (!trimmed) {
    return { ok: false, message: "Pick or enter a valid date/time string." };
  }

  const date = new Date(trimmed);
  if (Number.isNaN(date.getTime())) {
    return {
      ok: false,
      message: "Could not parse date string. Try ISO 8601 format such as 2026-12-24T12:00:00Z.",
    };
  }

  const ms = date.getTime();
  return {
    ok: true,
    seconds: Math.floor(ms / 1000),
    milliseconds: ms,
    utcIso: date.toISOString(),
  };
}

export interface RegexMatchItem {
  index: number;
  endIndex: number;
  match: string;
  groups: string[];
}

export function evaluateRegex(
  pattern: string,
  flags: string,
  sampleText: string
):
  | { ok: true; matches: RegexMatchItem[] }
  | { ok: false; message: string } {
  if (pattern === "") {
    return { ok: true, matches: [] };
  }

  let regex: RegExp;
  try {
    regex = new RegExp(pattern, flags);
  } catch (err) {
    return {
      ok: false,
      message: `Invalid regular expression: ${err instanceof Error ? err.message : "Syntax error."}`,
    };
  }

  const matches: RegexMatchItem[] = [];
  if (flags.includes("g")) {
    let m: RegExpExecArray | null;
    while ((m = regex.exec(sampleText)) !== null) {
      matches.push({
        index: m.index,
        endIndex: m.index + m[0].length,
        match: m[0],
        groups: m.slice(1).map((g) => (g === undefined ? "" : g)),
      });
      if (m[0].length === 0) {
        regex.lastIndex += 1;
      }
      if (matches.length >= 500) break;
    }
  } else {
    const m = regex.exec(sampleText);
    if (m) {
      matches.push({
        index: m.index,
        endIndex: m.index + m[0].length,
        match: m[0],
        groups: m.slice(1).map((g) => (g === undefined ? "" : g)),
      });
    }
  }

  return { ok: true, matches };
}

export type HashAlgorithmName = "SHA-1" | "SHA-256" | "SHA-512";

export async function computeWebCryptoHashes(
  input: string
): Promise<Record<HashAlgorithmName, string>> {
  const subtle = globalThis.crypto?.subtle;
  if (!subtle) {
    throw new Error("Web Crypto API is unavailable in this browser context.");
  }

  const data = new TextEncoder().encode(input);
  const algorithms: HashAlgorithmName[] = ["SHA-1", "SHA-256", "SHA-512"];
  const result = {} as Record<HashAlgorithmName, string>;

  await Promise.all(
    algorithms.map(async (alg) => {
      const digest = await subtle.digest(alg, data);
      const bytes = new Uint8Array(digest);
      result[alg] = Array.from(bytes)
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    })
  );

  return result;
}
