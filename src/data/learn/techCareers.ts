import { LearnSubject } from "./types";

export const techCareersSubject: LearnSubject = {
  slug: "tech-careers",
  title: "Tech Careers: Roadmaps, Portfolios & Remote Work",
  shortTitle: "Tech Careers",
  domain: "Applied Engineering & Careers",
  tagline: "A practical, realistic guide to learning software skills step by step, building standout proof-of-work, and succeeding in interviews and remote teams.",
  description: "Honest career guidance for beginners, self-taught learners, and students entering software and technology roles. Learn how to escape endless tutorials, pick Frontend vs. Backend vs. Full-Stack paths, present projects effectively, prepare calmly for interviews, and communicate clearly on remote teams.",
  kicker: "Career Strategy",
  accentColor: "border-l-emerald-600 dark:border-l-emerald-400",
  badge: "Core Curriculum",
  estimatedPace: "~8 min reading · 4 Sections (Self-paced practice optional)",
  totalChapters: 4,
  whatYouWillLearn: [
    "Why endless video watching ('Tutorial Purgatory') stalls growth—and how the 20/80 practice split fixes it",
    "Frontend vs. Backend vs. Full-Stack vs. Data/Cloud: matching roles to your natural strengths",
    "Essential Git & GitHub habits that signal professionalism to engineering teams",
    "Structuring a developer resume and 2–3 real project case studies instead of copied clones",
    "Preparing calmly for coding screens, take-home exercises, and remote async teamwork",
  ],
  prerequisites: [
    "Curiosity and steady weekly practice time (even 1–2 focused hours daily adds up fast)",
  ],
  realWorldApplications: [
    {
      domain: "Self-Taught & Student Job Searches",
      application: "Turning scattered mini-experiments into 2–3 clean deployed projects with clear README architecture notes that open interview doors.",
    },
    {
      domain: "Global Remote Engineering Teams",
      application: "Writing clear pull requests, helpful bug reports, and thoughtful async updates across time zones.",
    },
  ],
  chapters: [
    {
      slug: "how-to-become-a-developer-roadmap",
      subjectSlug: "tech-careers",
      chapterNumber: "01",
      title: "Escaping Tutorial Traps & Planning Your Learning Order",
      subtitle: "How to stop endlessly watching courses and start solving problems comfortably on your own.",
      readTime: "2 min read",
      difficulty: "Beginner",
      summary: "Break free from passive tutorial cycles with the 20/80 rule, and follow a calm 6-to-9 month sequence instead of chasing every trending framework.",
      sections: [
        {
          heading: "1. Breaking Out of Tutorial Purgatory",
          id: "tutorial-purgatory",
          content: [
            "Almost every self-taught coder hits the same frustrating phase: you finish a 10-hour video course feeling smart, open an empty folder to build your own idea, and freeze completely. People call this **tutorial purgatory**.",
            "Watching someone else drive does not teach you how to react at an unfamiliar intersection—only driving yourself does. Shift your study balance toward **20% reading or watching, and 80% typing code yourself**. As soon as you finish a short lesson, close the tutorial and rebuild a tweaked version from memory—making mistakes, reading error messages patiently, and fixing them line by line."
          ]
        },
        {
          heading: "2. Focus on One Stack Until You Ship Real Software",
          id: "focused-learning-order",
          content: [
            "Beginners frequently burn months switching tools—two weeks of Python, then Swift, then Rust, then AI agents—without finishing anything deployable. Pick *one* cohesive path for 4–6 months, such as:",
            "• **Month 1–2:** HTML, CSS, responsive layouts, and plain JavaScript fundamentals.",
            "• **Month 3:** Git/GitHub basics plus JavaScript APIs (`fetch`, async logic) and small vanilla web tools.",
            "• **Month 4–5:** React + Next.js (or Python + FastAPI/Flask) paired with one SQL database like PostgreSQL/SQLite.",
            "• **Month 6+:** Build, test, and deploy 2–3 original full projects live online."
          ],
          keyTakeaways: [
            "Spend **80%** of your learning hours building, breaking, and debugging your own code—not passively watching tutorials.",
            "Stick to one clear stack until you deploy complete apps before jumping to secondary frameworks."
          ]
        },
        {
          heading: "3. Practicing Real Debugging Instead of Guessing",
          id: "debugging-habit",
          content: [
            "When code fails, beginners often copy entire error blocks straight into chat before reading the first line of the stack trace. Spend five minutes inspecting exact file/line numbers, inspecting Chrome DevTools Network status codes, and logging intermediate variables—that debugging reflex compounds faster than watching any syntax lecture."
          ]
        }
      ]
    },
    {
      slug: "engineering-roles-git-workflow",
      subjectSlug: "tech-careers",
      chapterNumber: "02",
      title: "Choosing Your Path & Everyday Git / GitHub Habits",
      subtitle: "Comparing Frontend, Backend, Full-Stack, and Data roles—and mastering version control etiquette.",
      readTime: "2 min read",
      difficulty: "Beginner",
      summary: "Match engineering roles honestly to what kind of work energizes you, and practice clean Git branching and commit habits teams look for.",
      sections: [
        {
          heading: "1. Frontend, Backend, Full-Stack & Adjacent Roles",
          id: "role-comparison",
          content: [
            "Different roles emphasize very different daily work. You do not need to lock yourself into one forever, yet picking a starting focus sharpens your portfolio:"
          ],
          table: {
            title: "Common Tech Roles at a Glance",
            headers: ["Role", "Daily Focus", "Core Stack", "Fits People Who Enjoy..."],
            rows: [
              ["Frontend Engineer", "Interactive screens, accessibility, layout speed, design polish.", "HTML, CSS, JS/TypeScript, React/Next.js.", "Immediate visual feedback, UI craft, smooth user interactions."],
              ["Backend Engineer", "APIs, database modeling, security, background jobs, scaling.", "Node/Python/Go/Java, PostgreSQL, Redis, Docker.", "Data modeling, system reliability, API design, logic puzzles."],
              ["Full-Stack Engineer", "Owning entire small-to-medium features from database to UI.", "TypeScript/Next.js + SQL + cloud deployment.", "Product-minded builders wanting to ship complete features independently."],
              ["Cloud / DevOps Engineer", "Automated deployments, servers, monitoring, uptime & cost.", "Linux, Docker, Kubernetes, AWS/GCP, Terraform, CI/CD.", "Automation, reliability, networking, and developer tooling."]
            ]
          }
        },
        {
          heading: "2. Clean Git & GitHub Habits That Stand Out",
          id: "git-github-habits",
          content: [
            "Checking an applicant's GitHub takes hiring leads ten seconds. Avoid dumping one giant `'final project upload'` commit! Create small focused feature branches (`git checkout -b add-search-filter`), write clear present-tense commits (`Fix mobile navbar overflow on narrow screens`), never push `.env` secrets, and write a clear `README.md` with setup steps and screenshots."
          ],
          keyTakeaways: [
            "Pick an initial focus (**Frontend**, **Backend**, or **Full-Stack**) based on whether UI craft or backend systems excites you most.",
            "Keep clean **Git** history, small commits, and clear `README.md` setup notes on every public project."
          ]
        }
      ]
    },
    {
      slug: "resumes-portfolios-case-studies",
      subjectSlug: "tech-careers",
      chapterNumber: "03",
      title: "Building a Portfolio & Resume That Passes 30-Second Scans",
      subtitle: "Replacing generic tutorial clones with 2–3 real projects and writing crisp architecture summaries.",
      readTime: "2 min read",
      difficulty: "Intermediate",
      summary: "Understand what engineering managers look for in under 30 seconds, how to structure project case studies, and clean resume formatting.",
      sections: [
        {
          heading: "1. Two Strong Original Projects Beat Ten Generic Clones",
          id: "portfolio-case-studies",
          content: [
            "Recruiters and engineering leads look for three clear answers quickly: *Can you write clean code? Do you understand why you picked your tools? And can we trust you inside a real team codebase?*",
            "Cluttered pages with lagging 3D animations, broken phone layouts, or identical copied Netflix/To-Do clones work against you. Instead, showcase **2 or 3 thoughtful projects** solving genuine problems—each featuring a working live link, clean source code, and a short 4-line case study: **1. Problem Solved**, **2. Tech Stack & Why**, **3. Hardest Bug Fixed**, **4. Result / Performance**."
          ]
        },
        {
          heading: "2. Clean ATS-Friendly Resume Rules",
          id: "resume-clarity",
          content: [
            "Keep resumes simple, 1-page (for early/mid career), single-column, and machine-readable (**ATS-friendly**—avoid tricky multi-column text boxes or fake 'HTML: 90%' progress bars!). Lead bullet points with action + measurable outcome: *'Built searchable study library in Next.js serving 150+ static pages with zero TypeScript errors and <1s initial load.'*"
          ],
          keyTakeaways: [
            "Replace fragile tutorial clones with **2–3 live original projects** backed by clear `README` case studies.",
            "Keep resumes clean, single-column, outcome-focused, and free of meaningless skill percentage bars."
          ]
        },
        {
          heading: "3. Including Honest Scope & Accessibility Notes",
          id: "portfolio-honesty-a11y",
          content: [
            "Never inflate personal practice builds into fake commercial client contracts—engineering teams respect clarity and honesty (`Personal Experiment`, `Open Study Project`) paired with verified strengths like responsive `375px` mobile layouts, accessible keyboard controls, and clean TypeScript builds."
          ]
        }
      ]
    },
    {
      slug: "interviews-system-basics-remote-work",
      subjectSlug: "tech-careers",
      chapterNumber: "04",
      title: "Technical Interviews, Take-Homes & Remote Work Habits",
      subtitle: "Communicating clearly while thinking aloud, acing take-home projects, and thriving asynchronously.",
      readTime: "2 min read",
      difficulty: "Intermediate",
      summary: "Prepare systematically for live coding rounds and behavioral questions (`STAR` method), and learn the written communication habits remote tech teams prize.",
      sections: [
        {
          heading: "1. Live Coding, Take-Homes & Behavioral Stories (`STAR`)",
          id: "interview-preparation",
          content: [
            "• **Live Problem Solving:** Interviewers are not silently grading a typing contest—they want to see what it feels like to debug alongside you! Restate the problem in your own words, confirm inputs/edge cases (`What if the list is empty?`), outline a simple working approach before coding, and talk calmly through fixes.",
            "• **Take-Home Assignments:** Prioritize clean structure, clear naming, edge-case validation, a short `README` explaining tradeoffs (`With extra time I would add...`), and 3–4 focused tests over cramming flashy unasked extras.",
            "• **Behavioral Questions (`STAR`):** Prepare 4 crisp stories from real projects or past work structured cleanly: **Situation** (context), **Task** (your responsibility), **Action** (exactly what *you* did), and **Result** (measurable fix or lesson learned)."
          ]
        },
        {
          heading: "2. Succeeding on Distributed & Remote Engineering Teams",
          id: "remote-work-habits",
          content: [
            "On remote teams, people cannot walk past your desk to see what you are working on—your **written communication** becomes your visibility. Give proactive concise updates (*'Blocked on API CORS setting—here are the 2 fixes I tested and my question for Sam'* instead of quiet radio silence), document decisions in shared notes, and write thoughtful pull requests with test notes so teammates across time zones can approve your work effortlessly."
          ],
          keyTakeaways: [
            "Think aloud clearly in live interviews—clarify edge cases first and aim for clean working code before micro-optimizations.",
            "Great remote engineers over-communicate clearly in writing, share reproducible bug context, and unblock teammates asynchronously."
          ]
        }
      ]
    }
  ],
  comparisons: [
    {
      title: "Weak vs. Strong Portfolio Framing",
      headers: ["Element", "Forgettable Portfolio", "Interview-Ready Portfolio"],
      rows: [
        ["Projects Shown", "8 unfinished clones (`To-Do`, `Weather`, `Calculator`).", "2–3 complete original apps solving tangible problems, live & bug-free."],
        ["Project Description", "'Built with React and Tailwind CSS.'", "4 sentences explaining the problem, database/API design choices, and tricky tradeoffs solved."],
        ["Skills Section", "Progress bars (`JavaScript: 85%`, `Docker: 40%`).", "Grouped cleanly (`Languages`, `Frameworks & DB`, `Tooling`) proven inside projects above."]
      ]
    }
  ],
  exercises: [
    {
      title: "Exercise 01: Write a 4-Part Project Case Study",
      difficulty: "Beginner",
      objective: "Turn any project sitting on your laptop into an interview-ready `README.md` in 20 minutes.",
      steps: [
        "Open your best repo and add 4 clean sections: *What It Solves*, *Architecture / Stack*, *One Tricky Challenge & Fix*, and *Run Locally*.",
        "Capture 2 crisp desktop + mobile screenshots (free from sample Lorem Ipsum text) and embed them at the top."
      ]
    },
    {
      title: "Exercise 02: Draft Three `STAR` Behavioral Stories",
      difficulty: "Beginner",
      objective: "Write bullet notes for three common interview questions before applications start.",
      steps: [
        "Story 1: A tough bug you struggled with and how you methodically tracked down the root cause.",
        "Story 2: A time requirements changed or you disagreed respectfully with a teammate/client on approach.",
        "Story 3: A mistake you shipped or missed and what automated check or habit you added afterward."
      ]
    }
  ],
  faqs: [
    {
      question: "Do I need an expensive coding bootcamp or CS degree to break into tech?",
      answer: "A CS degree opens traditional internship doors smoothly, yet thousands of working engineers are self-taught or career switchers. What matters most is proving real capability through shipped software, clear fundamentals, consistent Git history, and solid problem-solving—all achievable cleanly with free high-quality resources and disciplined practice."
    },
    {
      question: "Should I apply for jobs even if I do not meet 100% of listed 'Requirements'?",
      answer: "Yes! Job descriptions describe an employer's ideal wishlist, not a rigid checklist. If you genuinely know 60–70% of the core stack and can show strong adjacent proof-of-work, apply confidently."
    }
  ],
  relatedArticleSlugs: [
    "will-ai-replace-jobs",
    "developing-digital-skills-ai-era",
    "how-to-validate-a-business-idea",
    "freelance-digital-toolkit"
  ],
  externalReferences: [
    { title: "The Missing Semester of Your CS Education (MIT)", type: "Official Docs" },
    { title: "Tech Interview Handbook", type: "Official Docs" },
    { title: "Roadmap.sh Developer Learning Paths", type: "Tool" }
  ]
};
