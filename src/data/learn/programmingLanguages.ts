import { LearnSubject } from "./types";

export const programmingLanguagesSubject: LearnSubject = {
  slug: "programming-languages",
  title: "Programming Languages: Paradigms, Memory & Compilers",
  shortTitle: "Programming Languages",
  domain: "Software & Web Development",
  tagline: "Understand why Python, TypeScript, C, Go, and Rust behave differently—and how human source code becomes machine instructions.",
  description: "Look beneath everyday syntax to see how programming languages actually work. Compare Imperative, Object-Oriented, and Functional styles, Static vs. Dynamic typing, memory safety (C vs. Garbage Collection vs. Rust Ownership), and how Lexers, Parsers, and JIT compilers execute programs.",
  kicker: "Language Paradigms",
  accentColor: "border-l-emerald-600 dark:border-l-emerald-400",
  badge: "Curriculum",
  estimatedPace: "~8 min reading · 4 Sections (Self-paced practice optional)",
  totalChapters: 4,
  whatYouWillLearn: [
    "How Imperative, Object-Oriented (OOP), Functional, and Declarative languages solve problems differently",
    "Static vs. Dynamic typing and how Type Inference gives safety without verbose typing",
    "Stack vs. Heap memory, Garbage Collection pauses, and Rust's compile-time Ownership model",
    "How Compilers and Interpreters work: Lexing tokens, Abstract Syntax Trees (ASTs), and JIT speedups",
  ],
  prerequisites: [
    "Basic experience reading or writing code in at least one language (Python, JavaScript, etc.)",
  ],
  realWorldApplications: [
    {
      domain: "Picking the Right Language for Each Job",
      application: "Teams pair Python for AI experiments, TypeScript for safe full-stack web apps, and Go or Rust for ultra-fast servers.",
    },
    {
      domain: "Linters, Formatters & Custom Tools",
      application: "Tools like ESLint, Prettier, and TypeScript parse your code into an AST tree to catch typos and auto-format files cleanly.",
    },
  ],
  chapters: [
    {
      slug: "paradigms-typing-compilers",
      subjectSlug: "programming-languages",
      chapterNumber: "01",
      title: "Language Paradigms: Imperative, OOP, Functional & Declarative",
      subtitle: "How different programming styles organize step-by-step instructions, objects, and clean transformations.",
      readTime: "2 min read",
      difficulty: "Beginner",
      summary: "Compare the four major coding paradigms using simple everyday analogies, and see why modern languages blend styles together.",
      sections: [
        {
          heading: "1. Four Ways Languages Express Ideas",
          id: "language-paradigms",
          content: [
            "Every programming language nudges you toward a particular mental model (**paradigm**):",
            "• **Imperative (Step-by-Step Cooking Recipe):** You spell out exact state-changing steps in order—*'Create `sum = 0`, loop item by item, add each price into `sum`.'* Fast and direct (C, Assembly, basic scripts).",
            "• **Object-Oriented / OOP (Bundled Blueprints):** Packs data and actions together inside **Classes** and objects—like a `Cart` object holding its own `items` plus `.addItem()` and `.checkout()` methods (Java, C#, C++).",
            "• **Functional (Data Pipelines Without Mutation):** Avoids editing shared variables in place. Instead, pure functions pass data cleanly through pipelines (`items.filter(...).map(...)`), guaranteeing the same input always yields the exact same output—making concurrent bugs much rarer (Haskell, Elixir, React/TypeScript).",
            "• **Declarative (*What* You Want, Not *How* to Loop):** Languages like **SQL** and **HTML/CSS** describe the final outcome (*'Give me the top 10 orders'*) while the engine chooses the execution steps."
          ]
        },
        {
          heading: "2. Side-by-Side Task Example: Imperative Loop vs. Functional Pipeline",
          id: "paradigm-code-example",
          content: [
            "Modern languages rarely stick rigidly to one style—TypeScript, Python, and Rust blend ideas across paradigms. Notice how filtering even numbers compares directly between manual index looping and a pure transformation pipeline:"
          ],
          codeSnippet: {
            language: "typescript",
            code: `// Imperative: tracks mutable index and push mutations manually
const nums = [1, 2, 3, 4, 5, 6];
const evensImp: number[] = [];
for (let i = 0; i < nums.length; i++) {
  if (nums[i] % 2 === 0) evensImp.push(nums[i] * 10);
}

// Functional: clear immutable data transformation
const evensFunc = nums.filter((n) => n % 2 === 0).map((n) => n * 10);`,
            caption: "Both return [20, 40, 60], while the functional pipeline avoids accidental shared-state side effects."
          },
          keyTakeaways: [
            "**Imperative** gives fine-grained step control; **OOP** models domain entities; **Functional** favors immutable data flows; **Declarative** states end goals cleanly."
          ]
        }
      ]
    },
    {
      slug: "type-systems-static-dynamic",
      subjectSlug: "programming-languages",
      chapterNumber: "02",
      title: "Type Systems: Catching Bugs Before Code Ever Runs",
      subtitle: "Comparing Static vs. Dynamic typing, Type Inference, and Strong vs. Weak conversions.",
      readTime: "2 min read",
      difficulty: "Intermediate",
      summary: "Learn why TypeScript, Go, and Rust catch whole categories of typos before deployment while Python and JavaScript favor rapid prototyping.",
      sections: [
        {
          heading: "1. Static vs. Dynamic Typing",
          id: "static-vs-dynamic",
          content: [
            "• **Dynamic Typing (Python, JavaScript, Ruby):** Variables do not lock down fixed types upfront—`x` can hold `'hello'` on line 1 and `42` on line 2. Great for tiny scripts and quick prototypes, though a typo like `user.emial` crashes *only* when a real customer runs that exact branch at runtime!",
            "• **Static Typing (TypeScript, Java, Go, Rust, C++):** Checks every variable and function shape *before* your code even runs. With modern **Type Inference** (`const price = 19.99` -> TypeScript automatically knows `price` is a `number`), you get editor autocomplete and typo safety without exhausting boilerplate.",
            "• **Strong vs. Weak Coercion:** Notice another dimension! Python is dynamically typed yet **strongly** checked (`'5' + 2` throws an honest error instead of guessing), whereas weak JavaScript silently joins `'5' + 2` into `'52'`—making static **TypeScript** hugely valuable on growing teams."
          ]
        },
        {
          heading: "2. Practical Trade-Offs: Prototyping Speed vs. Refactoring Safety",
          id: "type-tradeoffs",
          content: [
            "Static types eliminate entire bug categories—misspelled object keys, passing `undefined` where a date string is expected, or forgetting to update one switch branch after adding an enum option. On multi-file production apps, that instant red underline during editing saves hours of manual clicking.",
            "The flip side appears in quick one-off exploratory data scripts or unfamiliar third-party JSON payloads: validating dynamic external shapes cleanly still requires runtime schema checks (`if (typeof data?.id === 'string')` or Zod) because TypeScript types disappear completely once compiled to browser JavaScript!"
          ],
          keyTakeaways: [
            "**Static type checkers** catch mismatched arguments and missing fields across huge codebases *before* shipping to users.",
            "Modern **Type Inference** gives strong type safety without forcing you to annotate every obvious variable.",
            "Always combine static types with runtime validation when parsing external JSON or user-supplied inputs."
          ]
        }
      ]
    },
    {
      slug: "memory-management-gc-ownership",
      subjectSlug: "programming-languages",
      chapterNumber: "03",
      title: "Memory Management: Stack, Heap, Garbage Collection & Rust",
      subtitle: "How programs grab and clean up RAM safely without crashing or leaking gigabytes.",
      readTime: "2 min read",
      difficulty: "Intermediate",
      summary: "Understand the fast Stack vs. flexible Heap, compare Manual C freeing, Garbage Collection (Java/JS/Go), and Rust's compile-time Ownership model.",
      sections: [
        {
          heading: "1. The Fast Stack vs. The Flexible Heap",
          id: "stack-vs-heap",
          content: [
            "When code runs, variables live in two regions of RAM:",
            "• **The Stack:** A tidy LIFO tray holding tiny fixed-size local numbers inside active functions. Allocating and freeing happens instantaneously when a function finishes.",
            "• **The Heap:** A big warehouse for dynamic data whose size grows at runtime (user lists, uploaded strings, objects). Grabbing space is easy; the hard question across computer science is: *Who cleans up Heap memory once nobody needs it anymore?*"
          ],
          table: {
            title: "Three Ways Languages Clean Up Heap Memory",
            headers: ["Model", "How It Cleans RAM", "Strength", "Tradeoff / Risk"],
            rows: [
              ["Manual (`C`, `C++` raw)", "Programmer calls `malloc()` and `free()` by hand.", "Zero background pauses; tiny binary size and top hardware speed.", "Forgetting `free()` leaks RAM; freeing early (**Use-After-Free**) causes severe security crashes."],
              ["Garbage Collection / GC (`Java`, `Go`, `JS`, `Python`)", "A background collector automatically traces unused objects and sweeps them up.", "No memory leaks from simple pointer mistakes; very fast developer speed.", "Slightly higher RAM overhead and brief **GC pauses** during heavy sweeps."],
              ["Ownership & Borrowing (`Rust`)", "The compiler verifies at build time exactly *who owns* each value and frees it cleanly the line its owner ends.", "C-level speed with zero GC pauses AND memory safety!", "Steeper early learning curve satisfying the strict Borrow Checker."]
            ]
          },
          keyTakeaways: [
            "**Garbage Collection** trades small CPU/RAM overhead for easy safety; **Manual** gives raw speed with human risk; **Rust Ownership** achieves memory safety at compile time with zero runtime pauses."
          ]
        }
      ]
    },
    {
      slug: "compilers-interpreters-ast-jit",
      subjectSlug: "programming-languages",
      chapterNumber: "04",
      title: "Compilers, Interpreters & Just-In-Time (JIT) Engines",
      subtitle: "Tracing how `let total = price + tax;` turns into tokens, a grammar tree (AST), and lightning-fast CPU instructions.",
      readTime: "2 min read",
      difficulty: "Advanced",
      summary: "Follow the pipeline from human source text through Lexing, Parsing into an Abstract Syntax Tree, Compilation vs. Interpretation, and modern JIT optimization.",
      sections: [
        {
          heading: "1. Lexing, Parsing & Abstract Syntax Trees (AST)",
          id: "compiler-pipeline",
          content: [
            "Before any language executes `let total = 10 + 5;`, it breaks your raw characters down systematically:",
            "• **1. Lexer (Tokenizer):** Groups raw letters into meaningful word tokens: `[LET, IDENT('total'), EQUALS, NUM(10), PLUS, NUM(5)]`.",
            "• **2. Parser -> AST:** Turns flat tokens into a hierarchical **Abstract Syntax Tree (AST)** capturing order of operations (`+` sits neatly beneath `=` so `10 + 5` computes before assigning `total`).",
            "• **3. Execution Path:** An **Ahead-Of-Time Compiler** (Rust, Go, C++) translates that tree cleanly into native CPU machine bytes once before release. A **Bytecode + JIT Runtime** (Chrome's V8 JavaScript engine, Java JVM) starts running compact intermediate **bytecode** immediately, spots hot loops running thousands of times, and **Just-In-Time (JIT)** compiles those hot functions straight into fast native machine code on the fly!"
          ],
          diagram: {
            title: "From Human Code to Machine Execution",
            content: `  "let x = 2 + 3;" --> [ Lexer ] --> Tokens --> [ Parser ] --> AST Tree
                                                                    |
                 +---- Ahead-of-Time (C/Rust/Go): Native Machine Binary
                 +---- VM + JIT (JS V8 / JVM):    Bytecode -> Hot-Loop Machine Code`,
            caption: "Both compilers and modern JIT engines rely on Tokens and Abstract Syntax Trees first."
          },
          keyTakeaways: [
            "Every compiler or linter starts with **Lexing** (words) and **Parsing** into an **AST** (meaning tree).",
            "Modern runtimes (like V8 and JVM) blend fast startup with **JIT compilation** for near-native speed on busy loops."
          ]
        },
        {
          heading: "2. Why Understanding ASTs Helps Everyday Developers",
          id: "ast-everyday-uses",
          content: [
            "AST knowledge is not only for building new programming languages—everyday developer tools rely on AST transforms directly. ESLint walks your AST to flag unused variables; Prettier reprints AST nodes into consistent formatting; and SQL or JSON validators inspect token streams carefully instead of fragile string `.split()` regexes (try formatting or checking SQL tokens cleanly with our [SQL Formatter](/developer-tools/database-sql/sql-formatter))."
          ]
        }
      ]
    }
  ],
  comparisons: [
    {
      title: "Popular Languages Compared by Use Case",
      headers: ["Language", "Typing & Memory", "Best Known For"],
      rows: [
        ["Python", "Dynamic + Strong; GC", "AI/ML research, data science, automation scripts, backend APIs."],
        ["TypeScript / JavaScript", "Static (TS) / Dynamic (JS); JIT + GC", "Interactive browser UIs, Next.js full-stack apps, Node backends."],
        ["Go", "Static; Fast GC", "Cloud infrastructure, Docker/Kubernetes tools, fast network APIs."],
        ["Rust", "Static; Compile-Time Ownership", "Browsers, OS kernels, embedded chips, ultra-safe performance code."]
      ]
    }
  ],
  exercises: [
    {
      title: "Exercise 01: Sketch an AST by Hand",
      difficulty: "Beginner",
      objective: "Turn the math line `result = 4 + 2 * 3` into an Abstract Syntax Tree obeying multiplication priority.",
      steps: [
        "Place `=` at the top root with `result` on the left.",
        "Put `+` on the right branch, holding `4` on the left and `*` underneath on the right (`2` and `3`).",
        "Notice why evaluating from bottom leaves upward naturally enforces `2 * 3 = 6` before `4 + 6 = 10`!"
      ]
    },
    {
      title: "Exercise 02: Catch a Classic Dynamic Type Bug With TypeScript",
      difficulty: "Intermediate",
      objective: "See how Static Type Inference stops a sneaky addition bug (`'20' + 5 === '205'`).",
      steps: [
        "Write `function addTax(price: number, tax: number) { return price + tax; }`.",
        "Attempt calling `addTax('20', 5)`—observe TypeScript flagging the error immediately before the code runs."
      ]
    }
  ],
  faqs: [
    {
      question: "Do I need to learn C or Rust before getting a web or AI job?",
      answer: "No! Start with **Python** (for AI, data, and general logic) or **JavaScript/TypeScript** (for web engineering). Learning how a lower-level language manages memory later deepens your mental model once your fundamentals feel steady."
    },
    {
      question: "Why can't every language just be compiled so everything runs super fast?",
      answer: "Compiled systems languages often take extra compile time and strict memory planning, whereas scripted or JIT languages let small teams iterate, prototype UIs, and analyze live datasets far quicker. Every project trades machine speed against human speed."
    }
  ],
  externalReferences: [
    { title: "Crafting Interpreters (Robert Nystrom)", type: "Book" },
    { title: "TypeScript Handbook", type: "Official Docs" },
    { title: "The Rust Programming Language Book (Ownership Chapter)", type: "Book" }
  ]
};
