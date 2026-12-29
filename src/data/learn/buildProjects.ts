import { LearnSubject } from "./types";

export const buildProjectsSubject: LearnSubject = {
  slug: "build-projects",
  title: "Build Projects: Practical Step-by-Step Software Guides",
  shortTitle: "Build Projects",
  domain: "Applied Engineering & Careers",
  tagline: "Turn tutorials into real working apps—from sketching a crisp 1-page project spec to handling API errors and deploying live online.",
  description: "The fastest way to solidify programming skills is shipping real projects. Learn how to pick original ideas worth showing employers, write clear MVP scopes so projects actually finish, walk through two complete architectural builds (a Markdown Study Library and an API Tracker), and polish accessibility and performance before deploying.",
  kicker: "Hands-on Building",
  accentColor: "border-l-amber-600 dark:border-l-amber-400",
  badge: "Curriculum",
  estimatedPace: "~8 min reading · 4 Sections (Self-paced practice optional)",
  totalChapters: 4,
  whatYouWillLearn: [
    "Why original useful tools beat overused calculator/to-do clones on developer portfolios",
    "Writing a crisp 1-page Project Brief & Minimum Viable Product (MVP) checklist before coding",
    "Architecture walkthrough 1: Building a Searchable Markdown Study Library with dark mode",
    "Architecture walkthrough 2: Connecting a live external API with loading, empty, and error UI states",
    "Running a real pre-launch checklist: mobile responsiveness, keyboard access, clean README, and live deploy",
  ],
  prerequisites: [
    "Basic HTML, CSS, and either JavaScript/TypeScript or Python fundamentals",
    "Git & GitHub basics (`git add`, `commit`, `push`)",
  ],
  realWorldApplications: [
    {
      domain: "Developer Portfolios & Internships",
      application: "Sharing working live URLs that handle edge cases, mobile phones, and real data cleanly demonstrates immediate engineering readiness.",
    },
    {
      domain: "Micro-Tools & Indie Products",
      application: "Turning small everyday frustrations—like unit conversion calculators, invoice helpers, or curated directories—into helpful public apps.",
    },
  ],
  chapters: [
    {
      slug: "10-beginner-project-ideas",
      subjectSlug: "build-projects",
      chapterNumber: "01",
      title: "Picking Standout Ideas & Scoping Version 1 (MVP)",
      subtitle: "Moving beyond generic clones—and finishing what you start instead of getting stuck at 40%.",
      readTime: "2 min read",
      difficulty: "Beginner",
      summary: "Choose original beginner-to-intermediate software projects with real utility, and learn how a strict MVP checklist keeps scope creep from killing unfinished builds.",
      sections: [
        {
          heading: "1. What Separates Memorable Projects From Clones",
          id: "portfolio-standard",
          content: [
            "Hiring managers look past flashy rainbow gradients and cloned to-do apps quickly. A standout portfolio build solves one concrete problem cleanly, interacts with real state or external data, handles unexpected inputs gracefully, and reads clearly on both phones and desktops.",
            "Strong practical builds across skill levels include:",
            "• **1. Searchable Study Notes Library:** Reads local Markdown study guides, renders clean headings/code blocks, filters by topic tags, and saves reading progress locally.",
            "• **2. Interactive Budget / Runway Planner:** Takes monthly income, fixed bills, and savings goals to graph clear monthly projections instantaneously.",
            "• **3. Developer Resource Bookmark Hub:** Curates open-source CLI tools or APIs with fast instant search, category filters, and saved favorites.",
            "• **4. Spaced-Repetition Flashcard Trainer:** Tracks which CS or language cards you missed most often and schedules harder cards earlier."
          ]
        },
        {
          heading: "2. The 1-Page Project Spec (Finish Version 1 First)",
          id: "mvp-scoping",
          content: [
            "Half-finished repos pile up when builders add user profiles, dark themes, billing, and AI chat before basic screens even work! Before opening VS Code, spend 15 minutes writing a tiny **Version 1 (MVP) Checklist** with **at most 4 core behaviors** (*Must-Haves*) and push everything fancy into a **Version 2** parking list. Ship Version 1 live to Vercel or Netlify first—you will learn 3x more finishing 1 live app than starting 5 unfinished folders."
          ],
          keyTakeaways: [
            "Pick useful, original projects around topics you care about rather than copying overused video clones.",
            "Lock a small **Version 1 (MVP)** checklist first and deploy it live before adding optional Version 2 features."
          ]
        }
      ]
    },
    {
      slug: "walkthrough-searchable-study-library",
      subjectSlug: "build-projects",
      chapterNumber: "02",
      title: "Build Walkthrough 1: Minimalist Study Notes Viewer",
      subtitle: "Architecting clean files, fast client filtering, keyboard navigation, and dark mode support.",
      readTime: "2 min read",
      difficulty: "Beginner",
      summary: "Walk through folder structure, clean typed data separation, live search filtering, and theme persistence in a clean React/Next.js web app.",
      sections: [
        {
          heading: "1. Separating Content Data From Visual Components",
          id: "notes-viewer-architecture",
          content: [
            "One beginner habit that breaks projects early is hard-coding long paragraphs inside giant visual JSX files. Instead, keep your data neatly isolated (`src/data/notes.ts`) from UI components (`src/components/NoteCard.tsx`) so adding 50 new notes takes seconds without touching layout code!",
            "Pair that with derived filtering state (`notes.filter(n => n.title.toLowerCase().includes(query.toLowerCase()))`) rather than duplicating separate filtered arrays inside `useEffect`."
          ],
          codeSnippet: {
            language: "tsx",
            code: `"use client";
import { useState } from "react";

interface StudyNote {
  slug: string;
  title: string;
  topic: string;
  summary: string;
}

export function NotesFilter({ notes }: { notes: StudyNote[] }) {
  const [query, setQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("All");

  // Compute filtered list cleanly directly during render—no sync bugs!
  const visible = notes.filter((note) => {
    const matchesTopic = selectedTopic === "All" || note.topic === selectedTopic;
    const matchesText = note.title.toLowerCase().includes(query.trim().toLowerCase());
    return matchesTopic && matchesText;
  });

  return (
    <section className="space-y-4">
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Filter study notes..."
        aria-label="Filter study notes"
        className="w-full px-3 py-2 border border-neutral-300 dark:border-neutral-700"
      />
      <p className="text-xs font-mono text-neutral-500">Showing {visible.length} notes</p>
    </section>
  );
}`,
            caption: "Deriving `visible` straight from `query` and `selectedTopic` prevents out-of-sync React state bugs."
          },
          keyTakeaways: [
            "Keep content data separated from UI components so apps scale cleanly.",
            "Compute filtered or sorted lists directly during render instead of duplicating state inside `useEffect`."
          ]
        },
        {
          heading: "2. Adding Keyboard Accessibility & Persistent Preferences",
          id: "notes-viewer-polish",
          content: [
            "Two small refinements elevate a study notes viewer from demo code into an everyday tool: **keyboard shortcuts** (`Escape` to clear active searches, semantic `<label>` elements tied to inputs, visible `:focus-visible` outlines) and safe optional state persistence.",
            "When persisting non-sensitive UI preferences (such as dark mode in `localStorage`) inside server-rendered frameworks like Next.js, wrap reads inside `try/catch` and initialize before first paint so mismatched server/client states never flicker or trigger hydration warnings."
          ]
        }
      ]
    },
    {
      slug: "walkthrough-api-dashboard-states",
      subjectSlug: "build-projects",
      chapterNumber: "03",
      title: "Build Walkthrough 2: Handling Live APIs & Edge States",
      subtitle: "Designing for real-world latency—Loading skeletons, empty searches, timeouts, and clean error recovery.",
      readTime: "2 min read",
      difficulty: "Intermediate",
      summary: "Move beyond 'happy-path' coding by supporting all four real UI states (Loading, Success, Empty, Error) safely when fetching external REST APIs.",
      sections: [
        {
          heading: "1. The Four Real UI States Every App Needs",
          id: "four-ui-states",
          content: [
            "Tutorial projects often only code the **Happy Path**—assuming instant Wi-Fi and valid data forever. On real user phones in tunnels or on throttled networks, every API-connected view must handle four states cleanly:",
            "• **1. Loading:** Show a calm spinner or subtle skeleton card so users know work is happening (never a dead frozen screen!).",
            "• **2. Success (Populated):** Display results cleanly with readable formatting.",
            "• **3. Empty State:** When `results.length === 0`, show a helpful message (*'No notes match `docker`—try clearing filters'*) rather than blank whitespace.",
            "• **4. Error + Retry:** Wrap `fetch()` in `try/catch`, check `response.ok`, never trust raw external crashes to break the entire page, and give users a working `'Try Again'` button."
          ]
        },
        {
          heading: "2. Guarding Requests With Abort Timeouts & Safe JSON Parsing",
          id: "api-timeout-guardrails",
          content: [
            "Notice two common production bugs even experienced juniors miss: **`fetch()` does NOT reject on HTTP `404` or `500` responses** (you must explicitly check `if (!res.ok) throw new Error(...)`), and an upstream API that hangs silently can freeze serverless routes indefinitely unless capped with `AbortSignal.timeout(5000)`.",
            "Always parse payloads defensively too—inspect unexpected API JSON fields locally with our [JSON Validator](/developer-tools/json-validator) or [JSON Viewer](/developer-tools/json-viewer), and mock all four UI states (Loading, Empty, Error, Populated) cleanly using generated fixtures from [Mock JSON Generator](/developer-tools/mock-json-generator)."
          ],
          keyTakeaways: [
            "Never code only the Happy Path—explicitly design **Loading**, **Success**, **Empty**, and **Error + Retry** states for every external fetch.",
            "Check `response.ok` explicitly and set request timeouts (`AbortSignal.timeout`) on every upstream fetch."
          ]
        }
      ]
    },
    {
      slug: "launch-checklist-testing-deploy",
      subjectSlug: "build-projects",
      chapterNumber: "04",
      title: "Pre-Launch Polish, Accessibility & Deploying Live",
      subtitle: "The final 30-minute inspection checklist before sharing your project URL with users or hiring leads.",
      readTime: "2 min read",
      difficulty: "Intermediate",
      summary: "Run responsive mobile checks, basic keyboard/accessibility audits, TypeScript/build gates, and deploy cleanly via Git + Vercel or Netlify.",
      sections: [
        {
          heading: "1. Five Quick Checks Before Publishing Any Live Link",
          id: "launch-checklist",
          content: [
            "• **1. Mobile Width Test (`375px`):** Open Chrome DevTools -> Toggle Device Toolbar and verify nothing overflows horizontally sideways.",
            "• **2. Keyboard & Alt Check:** Can you hit `Tab` cleanly across menus and buttons? Do images have meaningful `alt` text and comfortable color contrast?",
            "• **3. Zero Leaked Secrets:** Verify `.env.local` stays listed inside `.gitignore` and private API keys only execute on backend server routes, never inside `'use client'` files!",
            "• **4. Clean Production Build:** Run `npx tsc --noEmit`, `npm run lint`, and `npm run build` locally—fixing every error before pushing.",
            "• **5. Push & Verify Live URL:** Connect your GitHub repository to Vercel or Netlify for automatic HTTPS and instant preview links, then click through your live URL on your actual phone."
          ]
        },
        {
          heading: "2. Metadata, Canonical URLs & Repository Hygiene",
          id: "launch-seo-hygiene",
          content: [
            "Finally, verify the fundamentals search engines and visitors rely on: ensure every public route has one clear `<h1>`, a unique page `<title>` and meta description, clean `robots.txt` rules that don't accidentally block public pages, and matching `canonical` links.",
            "If your repository tracks Next.js, Node, Python, or OS caches cleanly from day one, generate your `.gitignore` cleanly with our [.gitignore Generator](/developer-tools/git-devops/gitignore-generator) and validate `.env.example` templates with our [Environment Variable Formatter](/developer-tools/generators/env-formatter) so zero stray secrets reach public commit logs."
          ],
          keyTakeaways: [
            "Check `375px` mobile screens, keyboard `Tab` reachability, `.gitignore` safety, and clean `npm run build` before calling any project 'finished'.",
            "Verify distinct `<title>`, meta descriptions, and valid canonical URLs on every public route."
          ]
        }
      ]
    }
  ],
  comparisons: [
    {
      title: "Tutorial Coding vs. Real Engineering Projects",
      headers: ["Dimension", "Following Along With a Video", "Building Your Own MVP Project"],
      rows: [
        ["When Things Break", "Rewind video 20 seconds to check exact line.", "Read stack trace, inspect DevTools network tab, consult docs—builds real confidence!"],
        ["Decisions Made", "Author already picked layout, tools, and structure.", "You decide data models, state shape, error UI, and tradeoffs yourself."],
        ["Interview Story", "Hard to explain anything beyond syntax.", "Rich, genuine stories about bugs solved and design decisions."]
      ]
    }
  ],
  exercises: [
    {
      title: "Exercise 01: Write a 1-Page MVP Brief Before Your Next Build",
      difficulty: "Beginner",
      objective: "Turn an abstract idea (like 'a study timer' or 'a developer job tracker') into a concrete buildable specification.",
      steps: [
        "Write one clear sentence describing who uses it and what problem it solves.",
        "List strictly 3 to 4 Version 1 core features (for example: Add row, Filter by status, Persist in `localStorage`).",
        "Write a separate 'Not in V1' list (logins, themes, export PDFs) so you stay disciplined until Version 1 deploys live!"
      ]
    },
    {
      title: "Exercise 02: Audit Any Existing Project for the 4 UI States",
      difficulty: "Intermediate",
      objective: "Open Chrome DevTools -> Network -> Throttling (`Slow 3G` and `Offline`) on an app you built and watch what breaks.",
      steps: [
        "Switch network to `Slow 3G` and verify loading indicators appear cleanly.",
        "Switch network to `Offline`, click Fetch/Submit, and confirm a clear user-friendly retry message renders instead of a silent crash."
      ]
    }
  ],
  faqs: [
    {
      question: "How big does a project need to be to count on my portfolio?",
      answer: "Small and polished almost always beats huge and half-broken. A crisp single-purpose web app with clean responsive design, realistic sample data, working search/state, zero console errors, and thoughtful documentation impresses reviewers immediately."
    },
    {
      question: "What if someone already built a similar project?",
      answer: "Almost every useful software category already exists! Putting your own clean architecture, better UI clarity, or niche angle on a real problem (and building it without copying someone's tutorial step by step) is completely valid and normal."
    }
  ],
  relatedArticleSlugs: ["building-your-first-ai-workflow"],
  externalReferences: [
    { title: "Next.js Documentation & App Router Guide", type: "Official Docs" },
    { title: "Web.dev Learn Accessibility & Core Web Vitals", type: "Official Docs" },
    { title: "MDN Using the Fetch API", type: "Official Docs" }
  ]
};
