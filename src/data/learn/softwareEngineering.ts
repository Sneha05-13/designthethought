import { LearnSubject } from "./types";

export const softwareEngineeringSubject: LearnSubject = {
  slug: "software-engineering",
  title: "Software Engineering Principles & Design Patterns",
  shortTitle: "Software Engineering",
  domain: "Software & Web Development",
  tagline: "Learn how engineers design clean, testable, adaptable software that teams can maintain confidently for years.",
  description: "A practical guide to Software Engineering beyond syntax. Master SOLID clean-code principles, useful design patterns (Strategy, Factory, Observer), automated testing strategies, code reviews, and scaling choices like Monoliths vs. Microservices.",
  kicker: "Software Craft",
  accentColor: "border-l-blue-600 dark:border-l-blue-400",
  badge: "Curriculum",
  estimatedPace: "~8 min reading · 4 Sections (Self-paced practice optional)",
  totalChapters: 4,
  whatYouWillLearn: [
    "Why small messy shortcuts turn into unmaintainable 'spaghetti code' over months",
    "The five SOLID guidelines explained in plain English with TypeScript examples",
    "Practical Design Patterns (Strategy, Factory, Observer, Adapter) and when NOT to overuse them",
    "Building confidence with the Testing Pyramid: Unit, Integration, and End-to-End tests",
    "Choosing between clean Modular Monoliths and distributed Microservices",
  ],
  prerequisites: [
    "Basic experience writing small multi-file apps in any language",
    "Familiarity with functions, classes/objects, and Git basics",
  ],
  realWorldApplications: [
    {
      domain: "Long-Lived SaaS Products",
      application: "Modular architecture and automated test suites let twenty engineers ship new features daily without breaking checkout or logins.",
    },
    {
      domain: "Payment & Notification Pipelines",
      application: "The Strategy and Adapter patterns make swapping payment providers (Stripe -> PayPal) painless without rewriting core billing rules.",
    },
  ],
  chapters: [
    {
      slug: "solid-principles-clean-architecture",
      subjectSlug: "software-engineering",
      chapterNumber: "01",
      title: "Clean Code, Coupling & SOLID Principles",
      subtitle: "Organizing functions and modules so fixing one bug never accidentally breaks three unrelated features.",
      readTime: "2 min read",
      difficulty: "Intermediate",
      summary: "Understand high cohesion vs. tight coupling, translate all five SOLID acronyms into everyday habits, and spot premature over-engineering early.",
      sections: [
        {
          heading: "1. Low Coupling & High Cohesion",
          id: "coupling-cohesion",
          content: [
            "Writing a 50-line script that runs once is easy. Real **Software Engineering** is designing systems that dozens of developers—or your own future self six months later—can change safely without breaking unexpected parts.",
            "Two simple ideas guide clean structure: aim for **High Cohesion** (related logic sits cleanly together, like tax calculation inside a `tax/` helper) and **Low Coupling** (modules talk through small, clear inputs instead of peeking into each other's messy internal variables)."
          ]
        },
        {
          heading: "2. The Five SOLID Principles in Plain Language",
          id: "solid-overview",
          content: [
            "Popularized by Robert C. Martin, **SOLID** is a memorable checklist for keeping code flexible rather than brittle:",
            "• **S — Single Responsibility:** Give each file or function *one clear reason to change*. Do not pack SQL queries, discount math, and HTML email formatting into one 400-line function.",
            "• **O — Open/Closed:** Add new variants (like supporting a PDF export alongside CSV) by writing a small new plugin handler instead of modifying battle-tested core loops.",
            "• **L — Liskov Substitution:** Child implementations must behave safely wherever their parent interface is expected—never secretly throw unexpected `'Not supported'` errors on required methods.",
            "• **I — Interface Segregation:** Keep helper contracts slim so a read-only viewer does not get forced to define `save()` or `delete()` stubs.",
            "• **D — Dependency Inversion:** Pass dependencies like `database` or `emailSender` as clean parameters rather than hard-coding one vendor directly inside business rules—making automated testing effortless."
          ],
          keyTakeaways: [
            "Group closely related helpers together (**High Cohesion**) and minimize hidden cross-file tangles (**Low Coupling**).",
            "Follow **SOLID** pragmatically to make changes easier—avoid turning a 3-file app into 40 tiny abstract classes prematurely."
          ]
        }
      ]
    },
    {
      slug: "practical-design-patterns",
      subjectSlug: "software-engineering",
      chapterNumber: "02",
      title: "Essential Design Patterns Without Over-Engineering",
      subtitle: "How Strategy, Factory, Adapter, and Observer solve recurring structure headaches cleanly.",
      readTime: "2 min read",
      difficulty: "Intermediate",
      summary: "Learn four battle-tested software design patterns with short real-world examples—plus warning signs of 'pattern fever'.",
      sections: [
        {
          heading: "1. Four Design Patterns You Actually Use Often",
          id: "four-useful-patterns",
          content: [
            "Design patterns are simply named solutions to common structural puzzles engineers run into across projects:",
            "• **Strategy Pattern (Swappable Rules):** Instead of writing an endless `if (shipping === 'air') ... else if (shipping === 'sea') ... else if ...` chain everywhere prices are shown, give every shipping method one small function sharing the same `(weight) => cost` shape.",
            "• **Adapter Pattern (Plug Converter):** Wraps a quirky third-party SDK (say an old XML weather API) behind your own clean function signature so the rest of your app never leaks vendor quirks.",
            "• **Factory Pattern (Central Builder):** Keeps messy object setup logic in one clean builder function rather than repeating setup boilerplate across twenty files.",
            "• **Observer / Pub-Sub Pattern (Event Alerts):** Lets an order checkout emit `'order.completed'` once while independent listeners—email receipts, analytics, inventory—react quietly without coupling checkout directly to all three."
          ],
          codeSnippet: {
            language: "typescript",
            code: `// Strategy Pattern: clean swappable pricing rules without growing if/else chains
type DiscountRule = (total: number) => number;

const strategies: Record<string, DiscountRule> = {
  none: (total) => total,
  student: (total) => total * 0.8,   // 20% off
  holiday: (total) => Math.max(0, total - 15),
};

function calculateFinalPrice(total: number, tier: keyof typeof strategies) {
  const applyDiscount = strategies[tier] ?? strategies.none;
  return applyDiscount(total);
}`,
            caption: "Using Strategy maps in TypeScript keeps pricing rules isolated, readable, and trivial to extend."
          },
          keyTakeaways: [
            "Use **Strategy** to replace sprawling `if/else` rule branches and **Adapter** to isolate messy third-party SDKs.",
            "Introduce a pattern only *after* duplication or rigidity hurts—three clean lines of simple code beat unnecessary abstraction (**AHA / YAGNI**)."
          ]
        }
      ]
    },
    {
      slug: "automated-testing-quality",
      subjectSlug: "software-engineering",
      chapterNumber: "03",
      title: "Automated Testing, TDD & Shipping With Confidence",
      subtitle: "How Unit, Integration, and End-to-End tests catch bugs in seconds before users ever see them.",
      readTime: "2 min read",
      difficulty: "Intermediate",
      summary: "Climb the Testing Pyramid from fast Unit tests to real browser End-to-End checks, and understand practical Test-Driven Development (TDD).",
      sections: [
        {
          heading: "1. The Three Layers of Software Testing",
          id: "testing-pyramid",
          content: [
            "Manually clicking through twenty screens after every code edit slows teams down and inevitably misses edge cases. Automated tests verify core behavior in seconds:",
            "• **Unit Tests (Fast & Focused):** Test one pure function in isolation—say checking `calculateFinalPrice(100, 'student') === 80` and checking `$0` edge cases. You can run hundreds in under a second.",
            "• **Integration Tests (Connected Pieces):** Verify that two or three parts collaborate properly—for instance checking your `/api/orders` handler writes cleanly to a real test database and rejects missing fields.",
            "• **End-to-End (E2E) Tests (Real Browser Flow):** Tools like Playwright click real buttons in a headless browser to verify your top user paths (Sign Up -> Add to Cart -> Checkout) truly work together."
          ],
          callout: {
            type: "tip",
            title: "What Is TDD (Test-Driven Development)?",
            text: "In **TDD**, you write a small failing test describing what a function *should* do first (**Red**), write the simplest code to make it pass (**Green**), and tidy up messy code while keeping the test passing (**Refactor**). Even if you skip strict TDD, writing tests alongside tricky logic locks out regressions permanently."
          },
          keyTakeaways: [
            "Rely mostly on fast **Unit** and **Integration** tests, plus a concise set of **E2E** checks on critical user flows.",
            "Avoid heavily mocking every dependency inside tests—testing fake mocks often passes even when real code is broken."
          ]
        },
        {
          heading: "2. Writing High-Signal Tests Around Edge Cases",
          id: "high-signal-edge-tests",
          content: [
            "Testing only obvious happy paths creates false confidence. For any parser, billing helper, or API serializer, prioritize verifying tricky boundary conditions: empty strings `\"\"`, quotes or newlines inside CSV cells, timezone boundaries around midnight UTC, duplicate submissions, and explicit error messages on malformed inputs."
          ]
        }
      ]
    },
    {
      slug: "architecture-monoliths-microservices",
      subjectSlug: "software-engineering",
      chapterNumber: "04",
      title: "Architecture, Caching & Monoliths vs. Microservices",
      subtitle: "How growing apps handle heavier traffic cleanly—and why starting simple wins.",
      readTime: "2 min read",
      difficulty: "Advanced",
      summary: "Compare Modular Monoliths against Microservices honestly, and learn essential scaling tools: Read Caching, Background Job Queues, and constructive Code Reviews.",
      sections: [
        {
          heading: "1. Modular Monolith vs. Microservices",
          id: "monolith-vs-microservices",
          content: [
            "When startups read about Netflix running hundreds of tiny independent servers (**Microservices**), beginners sometimes split a brand-new app into 12 separate APIs before getting their first 100 users. That usually stalls everything.",
            "Starting with a clean **Modular Monolith**—one cohesive codebase separated internally into tidy domain folders (`auth/`, `billing/`, `learn/`)—gives fast local runs, instant function calls, and one unified database transaction. Only split out a dedicated Microservice later when one heavy module genuinely needs independent scaling, a different language (say Python ML worker beside a Node web app), or separate team release schedules."
          ],
          table: {
            title: "Modular Monolith vs. Microservices",
            headers: ["Criterion", "Modular Monolith", "Microservices"],
            rows: [
              ["Setup & Deployment", "Simple: one build, one deploy pipeline.", "Complex: service discovery, distributed logs, DevOps overhead."],
              ["Communication Speed", "Nanoseconds (direct in-process calls).", "Milliseconds over network HTTP/gRPC (can fail mid-call)."],
              ["Data Consistency", "Easy ACID database transactions across modules.", "Hard distributed sagas & eventual consistency."],
              ["Ideal Stage", "Early startups through medium/large engineering orgs.", "Large multi-team systems with distinct scaling bottlenecks."]
            ]
          },
          keyTakeaways: [
            "Start with a **Modular Monolith** organized into clean folders; extract separate services only when real scaling or team boundaries demand it.",
            "Pair **Caching** (like Redis for hot reads) and **Background Queues** (for slow emails/PDFs) to scale cleanly before splitting servers."
          ]
        },
        {
          heading: "2. Common Caching & Queue Pitfalls to Watch",
          id: "caching-queue-pitfalls",
          content: [
            "Two subtle pitfalls surface as apps scale: **stale cache invalidation** (caching user permissions or HTML navigation payloads too aggressively without clearing on updates) and **unbounded job retries** without idempotency keys (retrying a failed webhook five times and charging a card five times). Pair short TTL expirations cleanly with explicit cache keys and idempotent job IDs."
          ]
        }
      ]
    }
  ],
  comparisons: [
    {
      title: "Code Review Focus Areas",
      headers: ["Level", "Check This", "Leave Automated Tools to Check This"],
      rows: [
        ["Human Reviewer", "Clear naming, edge cases, data security, test coverage, simple architecture.", "Bracket placement, semicolons, unused imports (let ESLint/Prettier handle formatting!)."]
      ]
    }
  ],
  exercises: [
    {
      title: "Exercise 01: Refactor an `if/else` Jungle Using Strategy",
      difficulty: "Beginner",
      objective: "Take a long nested function calculating shipping rates for `'standard'`, `'express'`, `'overnight'`, and `'pickup'` and turn it into clean Strategy handlers.",
      steps: [
        "Define one clean input shape `(weightKg, distanceKm)` returning a cost number.",
        "Move each tier calculation into its own small named function inside a lookup map.",
        "Write 4 quick unit checks verifying normal weights and `0` weight edge cases."
      ]
    },
    {
      title: "Exercise 02: Write a Integration Test Around Edge Cases",
      difficulty: "Intermediate",
      objective: "Protect a user signup or cart API function against blank emails, negative prices, and duplicate requests.",
      steps: [
        "List 3 invalid inputs that might slip past browser UI validation.",
        "Assert your backend helper rejects each cleanly with descriptive status errors before touching the database."
      ]
    }
  ],
  faqs: [
    {
      question: "When is code 'clean enough' versus over-engineered?",
      answer: "Code is cleanly engineered when a teammate reading a file for the first time understands what it does in two minutes and can add a small variation safely. If adding one field forces editing six abstract factory wrapper files, it is over-engineered."
    },
    {
      question: "Should a small startup ever launch with Microservices?",
      answer: "Almost never. Network hops, split databases, and complex deployments eat months of valuable product time. Build a tidy **Modular Monolith** first—you can extract busy workers cleanly later if traffic truly demands it."
    }
  ],
  externalReferences: [
    { title: "Refactoring Guru: Design Patterns & SOLID", type: "Official Docs" },
    { title: "Martin Fowler: MonolithFirst & Software Architecture", type: "Official Docs" },
    { title: "The Pragmatic Programmer (Hunt & Thomas)", type: "Book" }
  ]
};
