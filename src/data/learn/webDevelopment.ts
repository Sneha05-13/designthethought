import { LearnSubject } from "./types";

export const webDevelopmentSubject: LearnSubject = {
  slug: "web-development",
  title: "Modern Full-Stack Web Development Architecture",
  shortTitle: "Web Development",
  domain: "Software & Web Development",
  tagline: "Understand what happens when you open a webpage—and how HTML, CSS, JavaScript, React, APIs, and databases work together.",
  description: "A practical, start-to-finish guide to modern web development. Trace how browsers load and draw pages, compare static vs. server rendering, build clean layouts with Flexbox and CSS Grid, write React and Next.js apps, and secure real backend APIs.",
  kicker: "Full-Stack Engineering",
  accentColor: "border-l-blue-600 dark:border-l-blue-400",
  badge: "Primary Guide",
  estimatedPace: "~16 min reading · 6 Chapters (Self-paced practice optional)",
  totalChapters: 6,
  whatYouWillLearn: [
    "Every step behind loading a webpage: DNS lookups, TCP connections, HTTPS encryption, and browser painting",
    "Where pages are built: Static Sites (SSG), Server Rendering (SSR), and Client-Side Apps (CSR)",
    "Building clean, mobile-friendly page layouts using semantic HTML5, Flexbox, and CSS Grid",
    "How JavaScript runs behind the scenes (the Event Loop, Promises, and `async/await`)",
    "How React components and Next.js Server Components simplify interactive interfaces",
    "Designing REST APIs, picking between SQL and NoSQL databases, and blocking common web attacks (XSS, SQL Injection)",
    "Using Git branches and automated deployment pipelines (CI/CD) to publish updates safely",
  ],
  prerequisites: [
    "Everyday comfort using files, folders, and a web browser",
    "A free code editor installed (such as VS Code or Cursor)",
    "Curiosity to open Chrome or Firefox Developer Tools (Right-Click -> Inspect)",
  ],
  realWorldApplications: [
    {
      domain: "Fast Content & News Websites",
      application: "Publications use frameworks like Next.js to pre-build thousands of pages ahead of time so articles open almost instantly worldwide and rank well in search engines.",
    },
    {
      domain: "Interactive Web Apps & Dashboards",
      application: "Tools like Notion, Figma, and analytics dashboards use React and live API updates so clicking buttons updates part of the screen smoothly without reloading the entire browser tab.",
    },
    {
      domain: "Online Stores & Checkouts",
      application: "Modern stores separate the storefront visuals from backend payment handlers (like Stripe) and inventory databases so millions of shoppers can browse fast while payments stay strictly verified.",
    },
  ],
  chapters: [
    {
      slug: "how-the-web-works-browser-rendering",
      subjectSlug: "web-development",
      chapterNumber: "01",
      title: "How the Web Works & How Browsers Draw Pages",
      subtitle: "From typing a web address and hitting Enter to seeing sharp text and colors on your screen.",
      readTime: "4 min read",
      difficulty: "Beginner",
      summary: "Follow the complete journey of opening a website—finding the server over the internet, securing the connection, and turning code into pixels.",
      sections: [
        {
          heading: "1. Finding the Server & Saying Hello",
          id: "network-journey",
          content: [
            "When you type `https://designthethought.com` and press Enter, a hidden relay race happens in fractions of a second. Computers on the internet do not route messages by human domain names; they need numbered street addresses called **IP addresses** (like `76.76.21.21`).",
            "• **1. DNS Lookup (The Internet Phonebook):** Your browser asks the **Domain Name System (DNS)** to translate the friendly name `designthethought.com` into the server's IP address—checking your browser memory, Wi-Fi router, and internet provider along the way.",
            "• **2. TCP 3-Way Handshake (Knocking Before Talking):** Before sending webpage files, your browser and the server agree on a reliable line of communication on port `443` (used for HTTPS). It takes three tiny messages: `SYN` ('Can we talk?'), `SYN-ACK` ('Yes, I hear you—ready?'), and `ACK` ('Great, starting now!').",
            "• **3. TLS Handshake (Checking IDs & Locking the Envelope):** Because the address starts with `https://`, both sides inspect the server's digital security certificate and agree on secret encryption keys so nobody on public Wi-Fi can read passwords or messages in transit.",
            "• **4. HTTP Request & Response:** Your browser sends an `HTTP GET` request asking for the homepage. The server replies with status `200 OK` and streams back HTML text."
          ],
          diagram: {
            title: "What Happens in Under 200 Milliseconds",
            content: `  [ Your Browser ]                                      [ Web Server ]
         | --- 1. DNS Lookup: "Where is designthethought.com?" ---> [ DNS Resolver: "76.76.21.21" ]
         |
         | --- 2. TCP Handshake (SYN / SYN-ACK / ACK) ------------> |
         | --- 3. TLS Encryption & Certificate Check -------------> |
         | --- 4. HTTP GET /index.html ---------------------------> |
         | <--- 5. Status 200 OK + HTML Bytes --------------------- |`,
            caption: "A webpage goes through name lookup, connection setup, encryption, and finally HTML delivery."
          }
        },
        {
          heading: "2. Turning Raw HTML & CSS Into Pixels (Critical Rendering Path)",
          id: "critical-rendering-path",
          content: [
            "Receiving HTML text is only half the story. Next, your browser engine (like Blink inside Chrome or Gecko inside Firefox) turns lines of angle-bracket code into painted pixels on your monitor. Engineers call these five steps the **Critical Rendering Path**:",
            "• **1. Build the DOM:** The browser reads your HTML top to bottom and builds a family tree of elements—headings, paragraphs, buttons, and links—called the **Document Object Model (DOM)**.",
            "• **2. Build the CSSOM:** As soon as it sees a stylesheet (`<link rel='stylesheet'>`), it turns your style rules (colors, fonts, sizes) into a matching rule tree called the **CSS Object Model (CSSOM)**.",
            "• **3. Combine into the Render Tree:** The browser merges DOM and CSSOM while skipping anything hidden—such as `<head>` tags or elements with `display: none`.",
            "• **4. Layout (Measuring Positions):** Knowing *what* appears and *what styles* apply, the browser calculates the exact width, height, and pixel `(x, y)` coordinates of every box on your screen size.",
            "• **5. Paint & Composite:** Finally, the browser fills in text, borders, images, and shadows onto layers and hands them to your graphics chip (GPU) to display on screen."
          ],
          keyTakeaways: [
            "**DNS** converts readable web addresses into numeric **IP addresses**; **TCP** and **TLS** create a reliable, encrypted tunnel.",
            "Browsers convert HTML into the **DOM**, CSS into the **CSSOM**, merge visible items into a **Render Tree**, measure positions (**Layout**), and draw pixels (**Paint**).",
            "Heavy files or giant layout changes slow down painting—keeping HTML clean and styles focused helps pages load noticeably faster."
          ]
        }
      ]
    },
    {
      slug: "frontend-vs-backend-rendering-strategies",
      subjectSlug: "web-development",
      chapterNumber: "02",
      title: "Frontend, Backend & Where Pages Are Built",
      subtitle: "Comparing Static Sites (SSG), Server Rendering (SSR), and Browser-Built Apps (CSR).",
      readTime: "2 min read",
      difficulty: "Beginner",
      summary: "Clarify what code belongs on the user's device versus your server, and learn how teams choose between static pre-built pages, server rendering, and single-page apps.",
      sections: [
        {
          heading: "1. Frontend vs. Backend: Who Does What?",
          id: "client-vs-server",
          content: [
            "Every modern web project splits its work between two places. Thinking clearly about this boundary prevents bugs and security holes from day one.",
            "• **Frontend (Client-Side):** Everything that runs inside the visitor's own browser—HTML structure, CSS design, buttons, menus, forms, and JavaScript animations. Because users can open Inspect Element and read anything sent to their browser, you must *never* trust frontend code alone for passwords, payments, or secret API keys.",
            "• **Backend (Server-Side):** Everything running safely on your own cloud servers—user logins, checking permissions, saving orders to a database, and calling paid external APIs. Languages like JavaScript (Node.js), Python, Go, and Java shine here."
          ]
        },
        {
          heading: "2. Three Ways to Build a Webpage (SSG, SSR & CSR)",
          id: "rendering-strategies",
          content: [
            "Think of a restaurant serving meals. Should the chef pre-pack popular lunches in the morning, cook each dish fresh when a diner sits down, or hand the diner raw ingredients to assemble at the table? Web frameworks use those exact three strategies:"
          ],
          table: {
            title: "Static vs. Server vs. Client Rendering",
            headers: ["Strategy", "When HTML Is Created", "Main Strength", "Main Tradeoff", "Best Used For"],
            rows: [
              [
                "Static Site Generation (SSG)",
                "Ahead of time when you deploy (`next build`).",
                "Blazing fast worldwide from CDNs, ultra-reliable, great for Google search rankings.",
                "Updating text requires a fresh build or background refresh.",
                "Learning guides, articles, marketing pages, documentation."
              ],
              [
                "Server-Side Rendering (SSR)",
                "Fresh on your server each time a visitor opens the link.",
                "Always shows live, personalized content with ready-made SEO HTML.",
                "Slower first byte than static files and needs active server compute.",
                "User profiles, live stock tickers, personalized feeds."
              ],
              [
                "Client-Side Rendering (CSR / SPA)",
                "Inside the user's browser using JavaScript after loading.",
                "Feels like a desktop app with instant page switches and zero full reloads.",
                "Slower blank start on slow phones; search crawlers prefer pre-rendered HTML.",
                "Logged-in SaaS workspaces, editors (Figma, Canva), admin dashboards."
              ]
            ]
          },
          keyTakeaways: [
            "Keep visual layout and interactivity on the **Frontend**; keep logins, databases, and secret API keys on the **Backend**.",
            "Use **Static Generation (SSG)** for fast public reading pages, **Server Rendering (SSR)** for fresh per-user data, and **Client Rendering (CSR)** for rich interactive tools."
          ]
        }
      ]
    },
    {
      slug: "html5-css3-responsive-layout-systems",
      subjectSlug: "web-development",
      chapterNumber: "03",
      title: "Semantic HTML5, CSS Flexbox & CSS Grid",
      subtitle: "Writing meaningful markup and building clean layouts that adapt cleanly to phones, tablets, and desktops.",
      readTime: "2 min read",
      difficulty: "Beginner",
      summary: "Learn why semantic tags improve accessibility and search visibility, and master the one rule that separates Flexbox from CSS Grid.",
      sections: [
        {
          heading: "1. Meaningful HTML Instead of `<div>` Soup",
          id: "semantic-markup",
          content: [
            "When beginners start coding, it is tempting to wrap every box on a page inside generic `<div>` tags. The page might still look okay visually, yet anyone using a screen reader—and Google's search crawler—has no clue which text is the main navigation, which is the main article, and which is just a footer notice.",
            "Using **semantic HTML5 tags** like `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, and `<footer>` solves this cleanly. Always put one clear `<h1>` heading at the top of each page, add meaningful `alt` descriptions on photos, and use `<button>` for clickable actions rather than styled `<div>` boxes so keyboard navigation works automatically."
          ]
        },
        {
          heading: "2. Flexbox vs. CSS Grid Made Simple",
          id: "flexbox-grid-deepdive",
          content: [
            "Beginners often wonder whether to use Flexbox or CSS Grid. The rule of thumb is simple: **count the dimensions**.",
            "• **CSS Flexbox (1 Dimension):** Built for arranging items neatly along *one line*—either horizontally in a row or vertically in a column. Reach for Flexbox on navigation bars, button rows, tag lists, or centering an icon beside text (`display: flex; align-items: center; justify-content: space-between`).",
            "• **CSS Grid (2 Dimensions):** Built for controlling *rows and columns at the same time*. Reach for CSS Grid on card galleries, magazine spreads, and dashboard panels where cards must line up neatly across both directions."
          ],
          codeSnippet: {
            language: "css",
            code: `/* Mobile-first responsive 3-column card grid */
.editorial-grid {
  display: grid;
  grid-template-columns: 1fr; /* 1 column on phones */
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

@media (min-width: 768px) {
  .editorial-grid {
    grid-template-columns: repeat(2, 1fr); /* 2 columns on tablets */
  }
}

@media (min-width: 1024px) {
  .editorial-grid {
    grid-template-columns: repeat(3, 1fr); /* 3 columns on laptops */
  }
}`,
            caption: "Start with 1 column for small phones, then expand to 2 and 3 columns as screen width grows."
          },
          keyTakeaways: [
            "Use semantic HTML (`<nav>`, `<main>`, `<article>`, `<button>`) so screen readers and search engines understand your page clearly.",
            "Use **Flexbox** for single-row or single-column alignment; use **CSS Grid** when arranging both rows and columns together."
          ]
        }
      ]
    },
    {
      slug: "modern-javascript-react-nextjs",
      subjectSlug: "web-development",
      chapterNumber: "04",
      title: "Modern JavaScript, React & Next.js",
      subtitle: "How async JavaScript works, why React thinks in components, and how Next.js Server Components cut browser bloat.",
      readTime: "3 min read",
      difficulty: "Intermediate",
      summary: "Understand the JavaScript Event Loop, switch cleanly to React's component way of thinking, and see how Next.js blends server speed with smooth interactivity.",
      sections: [
        {
          heading: "1. How JavaScript Handles Waiting Without Freezing",
          id: "js-engine-mechanics",
          content: [
            "JavaScript runs on a single main thread—meaning it executes only one line at a time. Imagine a café with just one cashier taking orders. If that cashier stood frozen for three minutes waiting for every coffee machine to brew before talking to the next customer, the entire shop would lock up.",
            "Instead, JavaScript uses the **Event Loop**. While waiting for slow tasks—like fetching data from an API or waiting on a timer—the browser hands that waiting work off to background Web APIs. JavaScript keeps responding to clicks and scrolling right away. Once the network reply arrives, its follow-up code enters a queue and runs as soon as the main thread is free.",
            "Modern JavaScript uses **`async` and `await`** around **Promises** so waiting for network data reads cleanly from top to bottom without tangled nested callbacks. Alongside that, engineers use `const` by default and non-mutating array tools (`map`, `filter`, `reduce`) to avoid accidental side effects."
          ]
        },
        {
          heading: "2. React Components & Next.js Server Components",
          id: "react-and-nextjs",
          content: [
            "In older websites, updating a shopping cart badge meant manually digging into the page with `document.getElementById()` to rewrite text in five places. As apps grew larger, tiny mismatches crept in everywhere.",
            "**React** replaced manual page editing with a clean idea: **`UI = f(State)`**. You describe what your interface should look like for any given data state—broken into reusable pieces called **components** (like `<Navbar />`, `<Card />`, `<SearchModal />`). Whenever state changes, React updates only the changed parts on screen automatically.",
            "**Next.js Server Components** take React one step further. In the Next.js App Router, components run strictly on your server by default. They can read files or fetch database records cleanly without shipping heavy JavaScript down to the visitor's phone. You only mark specific interactive widgets (like search bars or dropdown toggles) with `'use client'` at the top of the file."
          ],
          codeSnippet: {
            language: "tsx",
            code: `// Runs safely on the server — ships zero unnecessary React code to the browser
import React from "react";

export default async function ChapterPage({ params }: { params: { slug: string } }) {
  const chapter = await getChapterData(params.slug);

  return (
    <article className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="font-serif text-4xl font-bold text-neutral-950 dark:text-white">
        {chapter.title}
      </h1>
      <p className="text-sm font-mono text-neutral-500 mt-2">
        {chapter.readTime} • {chapter.difficulty}
      </p>
      <div className="mt-8">
        {chapter.summary}
      </div>
    </article>
  );
}`,
            caption: "A Next.js App Router Server Component fetching data on the server and returning clean HTML."
          },
          keyTakeaways: [
            "JavaScript stays responsive during slow network calls thanks to the **Event Loop**, **Promises**, and `async/await`.",
            "**React** builds interfaces out of reusable components that update automatically when data changes.",
            "**Next.js Server Components** keep heavy work on the server and reserve `'use client'` strictly for interactive controls."
          ]
        }
      ]
    },
    {
      slug: "backend-apis-databases-node",
      subjectSlug: "web-development",
      chapterNumber: "05",
      title: "Backend APIs & Choosing a Database",
      subtitle: "How REST APIs work like restaurant waiters, and how SQL and NoSQL store data reliably.",
      readTime: "2 min read",
      difficulty: "Intermediate",
      summary: "Learn standard REST HTTP actions (`GET`, `POST`, `PATCH`, `DELETE`), see how backend servers connect frontend apps to data, and compare PostgreSQL with NoSQL.",
      sections: [
        {
          heading: "1. What a REST API Actually Is",
          id: "rest-api-design",
          content: [
            "Customers at a restaurant do not walk into the hot kitchen to cook their own soup. Instead, a waiter takes their order from a clear menu, delivers it to the kitchen, and carries back the finished dish.",
            "An **API (Application Programming Interface)** is that waiter between your frontend app and your backend database. **REST** is the most common style of web API, using simple web addresses and standard HTTP verbs to say what action you want:"
          ],
          table: {
            title: "Standard REST API Actions",
            headers: ["HTTP Verb", "Example Endpoint", "What It Does", "Real Example"],
            rows: [
              ["`GET`", "`/api/articles`", "Reads a list or a single item (never modifies data).", "Loading a list of blog posts or opening post `#42`."],
              ["`POST`", "`/api/articles`", "Creates a brand-new record.", "Submitting a signup form or publishing a new post."],
              ["`PUT` / `PATCH`", "`/api/articles/42`", "Updates an existing item (`PATCH` updates select fields; `PUT` replaces whole record).", "Saving an updated profile headline or email."],
              ["`DELETE`", "`/api/articles/42`", "Removes a specific record.", "Deleting a draft comment or closing an account."]
            ]
          }
        },
        {
          heading: "2. Relational (SQL) vs. Document (NoSQL) Databases",
          id: "sql-vs-nosql",
          content: [
            "Once your backend receives data, it needs a permanent filing system that survives server restarts. Almost every project picks between a structured **Relational (SQL)** database and a flexible **Document (NoSQL)** database:"
          ],
          table: {
            title: "SQL vs. NoSQL Compared",
            headers: ["Feature", "Relational / SQL (PostgreSQL, MySQL)", "Document / NoSQL (MongoDB, DynamoDB)"],
            rows: [
              ["How Data Looks", "Neat spreadsheet-style tables with strict columns and data types.", "Flexible JSON-like documents where fields can vary per entry."],
              ["Linking Data", "Connects tables cleanly using IDs (Foreign Keys) and `JOIN` queries.", "Stores related details nested inside the same document or looks up IDs in code."],
              ["Reliability Rules", "Strict **ACID** transactions—bank transfers either finish 100% or roll back cleanly.", "**BASE** model—prioritizes fast writes and spreads updates across servers shortly after."],
              ["Best Used For", "Accounts, orders, payments, user profiles, and most SaaS apps.", "Quick prototypes, activity logs, telemetry feeds, or uneven product catalogs."]
            ]
          },
          keyTakeaways: [
            "REST APIs match clear web URLs with HTTP verbs (`GET` read, `POST` create, `PATCH` update, `DELETE` remove).",
            "Choose **PostgreSQL (SQL)** by default when relationships and exact transaction accuracy matter; pick **NoSQL** when document shapes change constantly."
          ]
        }
      ]
    },
    {
      slug: "security-git-deployment-production",
      subjectSlug: "web-development",
      chapterNumber: "06",
      title: "Web Security, Git & Publishing Safely",
      subtitle: "Defending against common hacks, working on Git branches, and shipping zero-downtime updates.",
      readTime: "2 min read",
      difficulty: "Advanced",
      summary: "Protect websites from Cross-Site Scripting (XSS) and SQL Injection, keep your team codebase tidy with Git Pull Requests, and automate live deployments with CI/CD.",
      sections: [
        {
          heading: "1. Four Essential Web Security Habits",
          id: "web-security-owasp",
          content: [
            "Security is not something you sprinkle on the night before launch. Understanding a few everyday vulnerabilities from the **OWASP Top 10** prevents almost all beginner breaches:",
            "• **Cross-Site Scripting (XSS):** Happens when an attacker types `<script>` code into a comment box or profile name and your site accidentally runs that code inside other visitors' browsers—stealing login cookies. Modern React escapes displayed strings automatically, and you should never drop raw uncleaned HTML into `dangerouslySetInnerHTML`.",
            "• **SQL Injection (SQLi):** Happens when raw user input is glued straight into a database query string, letting someone type `' OR 1=1 --` to trick your database into dumping user rows. Always use parameterized queries or safe ORMs (like Prisma or Drizzle) so user text is never mistaken for SQL commands.",
            "• **CORS (Cross-Origin Resource Sharing):** A browser safety fence that stops random external websites from silently calling your private backend endpoints using a logged-in visitor's browser.",
            "• **Content Security Policy (CSP):** Special response headers telling the browser strictly which trusted domains are allowed to load scripts, images, and fonts on your site."
          ]
        },
        {
          heading: "2. Safe Publishing with Git & CI/CD",
          id: "git-cicd-pipeline",
          content: [
            "On professional software teams, nobody edits code directly on the live server. Developers work inside separate **Git feature branches** (`git checkout -b fix-header`), test locally, and open a **Pull Request (PR)** for teammates to inspect.",
            "Whenever code is pushed, an automated **Continuous Integration (CI)** check runs automatically—verifying TypeScript types (`tsc --noEmit`), linting rules (`eslint`), tests, and the full production build (`npm run build`). Only after every green check passes does **Continuous Deployment (CD)** (such as Vercel or GitHub Actions) publish the updated site globally with zero downtime."
          ],
          keyTakeaways: [
            "Defend against **XSS** by escaping user content and against **SQL Injection** by always using parameterized queries or an ORM.",
            "Use **Git feature branches** and **automated CI/CD checks** so broken code never reaches live users."
          ]
        }
      ]
    }
  ],
  comparisons: [
    {
      title: "Vanilla JavaScript vs. React for Building Web Apps",
      headers: ["Comparison Point", "Plain (Vanilla) JavaScript", "React Ecosystem"],
      rows: [
        ["Updating the Screen", "You update DOM elements by hand everywhere state changes.", "Automatic—describe the view once and React keeps UI synced with state."],
        ["Reusing Pieces", "Requires manual cloning or custom template functions.", "Clean modular components (`<Button />`, `<Card />`) reused anywhere."],
        ["Setup Needed", "Zero tools required; runs natively in every browser.", "Uses a build tool (Vite or Next.js) to compile JSX and bundle files."],
        ["Best For", "Small interactive widgets, learning basics, ultra-light pages.", "Medium-to-large apps, dashboards, multi-person engineering teams."]
      ]
    }
  ],
  exercises: [
    {
      title: "Exercise 01: Build a Clean Reading Page with a Live Table of Contents",
      difficulty: "Beginner",
      objective: "Fetch a text article, display it inside semantic HTML with responsive CSS Grid, and highlight whichever section heading is currently visible as the user scrolls.",
      steps: [
        "Build a page layout using semantic `<header>`, `<aside>` (for the outline), and `<main>` (for reading).",
        "Use CSS Grid so the outline sits beside the article on desktop and stacks cleanly on mobile phones.",
        "Load headings dynamically and generate clickable `#section-id` links.",
        "Use the browser's `IntersectionObserver` API in JavaScript to highlight the active link smoothly while scrolling."
      ]
    },
    {
      title: "Exercise 02: Build Safe Login Cookies in Next.js / Node.js",
      difficulty: "Intermediate",
      objective: "Protect user accounts properly by hashing passwords with `bcrypt`, signing a login token (`JWT`), and locking it inside an `HttpOnly` cookie that browser scripts cannot steal.",
      steps: [
        "Create a `POST /api/auth/login` endpoint accepting an email and password.",
        "Compare the submitted password safely against the stored hash using `bcrypt.compare()`.",
        "Sign a JSON Web Token (`JWT`) containing only non-sensitive user identity (`userId`).",
        "Attach the cookie with `HttpOnly`, `Secure`, and `SameSite=Strict` flags so JavaScript XSS scripts cannot read it.",
        "Add server middleware on protected routes to verify the token before returning private data."
      ]
    }
  ],
  faqs: [
    {
      question: "Should I learn HTML, CSS, and JavaScript before starting React or Next.js?",
      answer: "Yes! React and Next.js are written in JavaScript and output HTML and CSS. If you skip fundamentals, it feels mysterious why a layout breaks or why `.map()` behaves oddly. Spending 4 to 6 weeks making small plain-JS projects first makes learning React dramatically easier and faster."
    },
    {
      question: "What is the difference between a regular API and a Webhook?",
      answer: "A regular API is like checking your mailbox yourself ('pulling' data whenever your app asks). A Webhook is like receiving a text message the instant a package drops ('pushing' an event)—for example, Stripe calling your server automatically the second a customer's payment goes through."
    }
  ],
  relatedArticleSlugs: ["building-your-first-ai-workflow", "canva-magic-studio-review"],
  externalReferences: [
    { title: "MDN Web Docs (Mozilla Developer Network)", type: "Official Docs" },
    { title: "Next.js Official Learn Course & Docs", type: "Official Docs" },
    { title: "OWASP Top 10 Web Security Risks", type: "Specification" },
  ]
};
