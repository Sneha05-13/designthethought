import { LearnSubject } from "./types";

export const dbmsSubject: LearnSubject = {
  slug: "dbms",
  title: "Database Management Systems (DBMS) & Data Modeling",
  shortTitle: "DBMS",
  domain: "Computer Science & Systems",
  tagline: "Learn how databases structure records cleanly, answer complex SQL questions, stay fast at scale, and protect transactions from crashes.",
  description: "A complete, step-by-step study guide to Database Management Systems. Start from why plain spreadsheets break, design clean Entity-Relationship models and normalized tables (1NF to BCNF), write everyday SQL queries and JOINs, and understand ACID safety and B-Tree indexing.",
  kicker: "Data Engineering",
  accentColor: "border-l-emerald-600 dark:border-l-emerald-400",
  badge: "Core Curriculum",
  estimatedPace: "~9 min reading · 4 Sections (Self-paced practice optional)",
  totalChapters: 4,
  whatYouWillLearn: [
    "Why real apps outgrow spreadsheets and use a Database Management System (DBMS)",
    "Relational foundations: Tables, Rows, Columns, Primary Keys, and Foreign Keys",
    "Entity-Relationship (ER) modeling and Normalization (1NF, 2NF, 3NF, BCNF) to stop bad duplicates",
    "Writing practical SQL queries: `SELECT`, `WHERE`, `INNER/LEFT JOIN`, `GROUP BY`, and aggregations",
    "How B-Tree and Hash indexes shrink slow full-table scans into millisecond lookups",
    "How ACID transactions, Isolation levels, and locks prevent double-spending and data corruption",
  ],
  prerequisites: [
    "Basic familiarity with spreadsheets (tables made of rows and columns)",
    "Simple logical thinking (comparing values, `AND` / `OR` conditions)",
  ],
  realWorldApplications: [
    {
      domain: "Banking, Payroll & E-Commerce Ledgers",
      application: "Relational databases guarantee that deducting money from one account and crediting another succeed or fail together with zero lost dollars.",
    },
    {
      domain: "Product Catalogs & User Accounts",
      application: "PostgreSQL and MySQL power millions of web apps, storing linked users, orders, subscriptions, and search indexes reliably.",
    },
    {
      domain: "Analytics & Business Reporting",
      application: "Data analysts write SQL aggregations (`GROUP BY`, `SUM`, `AVG`) across millions of historical sales rows to track growth accurately.",
    },
  ],
  chapters: [
    {
      slug: "relational-model-sql-acid",
      subjectSlug: "dbms",
      chapterNumber: "01",
      title: "Database Fundamentals & The Relational Model",
      subtitle: "Why real software outgrows plain files and how linked tables organize information cleanly.",
      readTime: "2 min read",
      difficulty: "Beginner",
      summary: "See why storing data in messy text files or spreadsheets breaks down under concurrent users, and learn Edgar Codd's relational table and key design.",
      sections: [
        {
          heading: "1. Why Plain Files Fail—And What a DBMS Solves",
          id: "why-dbms",
          content: [
            "Suppose a small bookstore keeps all sales inside a single CSV spreadsheet on a shared folder. As soon as two cashiers save edits at the same second, one overwrites the other's orders. Searching 500,000 rows gets painfully slow, nobody prevents typing `'ABC'` into a price column, and one power cut mid-save corrupts the file.",
            "A **Database Management System (DBMS)**—like **PostgreSQL**, **MySQL**, or **SQLite**—is dedicated software built specifically to guard your data files. It enforces strict data types, lets thousands of users read and write simultaneously without clobbering each other, answers queries quickly using indexes, and survives crashes cleanly."
          ]
        },
        {
          heading: "2. Tables, Primary Keys & Foreign Keys",
          id: "relational-model",
          content: [
            "Introduced by computer scientist **Edgar F. Codd** in 1970, the **Relational Model** stores data in neat tables (**relations**) made of rows (**tuples**) and typed columns (**attributes**).",
            "• **Primary Key (`PK`):** One unique ID column (like `user_id`) that never repeats or stays empty, giving every single row an unmistakable identity.",
            "• **Foreign Key (`FK`):** A column in another table (like `orders.user_id`) pointing back to a valid Primary Key in `users`. The database physically forbids creating an order linked to a non-existent customer (**Referential Integrity**)."
          ],
          diagram: {
            title: "Connecting Two Tables Safely with Keys",
            content: `  [ users ]                                  [ orders ]
  +---------+-------+-----------------+      +----------+---------+--------+
  | user_id | name  | email           |      | order_id | user_id | total  |
  | (PK) 1  | Asha  | asha@site.com   | <--- | (PK) 101 | (FK) 1  | $49.00 |
  | (PK) 2  | Sam   | sam@site.com    | <--- | (PK) 102 | (FK) 2  | $19.00 |
  +---------+-------+-----------------+      +----------+---------+--------+`,
            caption: "A Foreign Key links each order cleanly to one real user row instead of copying Asha's email 50 times."
          },
          keyTakeaways: [
            "A **DBMS** prevents data corruption, supports simultaneous users safely, and accelerates searches.",
            "Every table relies on a unique **Primary Key**, while **Foreign Keys** connect related tables cleanly without orphan records."
          ]
        }
      ]
    },
    {
      slug: "er-modeling-database-normalization",
      subjectSlug: "dbms",
      chapterNumber: "02",
      title: "ER Modeling & Normalization (1NF to BCNF)",
      subtitle: "Designing database tables before writing code—and eliminating messy duplicate updates.",
      readTime: "2 min read",
      difficulty: "Intermediate",
      summary: "Sketch entities and relationships cleanly, then walk step by step through First, Second, Third, and Boyce-Codd Normal Forms using plain everyday examples.",
      sections: [
        {
          heading: "1. Sketching Entities & Relationships First",
          id: "er-modeling",
          content: [
            "Before creating tables, engineers draw an **Entity-Relationship (ER) diagram** listing core nouns (**Entities**, such as `Student`, `Course`, `Enrollment`) and how they connect:",
            "• **One-to-One (`1:1`):** One user has one private tax profile.",
            "• **One-to-Many (`1:N`):** One author publishes many articles (most common relationship—put the author's ID inside the `articles` table).",
            "• **Many-to-Many (`M:N`):** Many students enroll in many courses. You model this cleanly using a third middle **Join Table** (`enrollments` holding `student_id` + `course_id`)."
          ]
        },
        {
          heading: "2. Database Normalization: Stopping Update Bugs",
          id: "normalization-forms",
          content: [
            "What goes wrong if you cram everything—student name, course name, and instructor office number—into one giant table? You hit three painful **Anomalies**: changing an instructor's office forces editing 200 rows (**Update Anomaly**), deleting the last student accidentally erases the whole course record (**Deletion Anomaly**), and you cannot add a new course until a student joins (**Insertion Anomaly**).",
            "**Normalization** eliminates these traps in clear steps:"
          ],
          table: {
            title: "Normalization Forms Explained Simply",
            headers: ["Normal Form", "Simple Rule", "What It Fixes"],
            rows: [
              ["1NF (First Normal Form)", "One single value per cell; no comma-separated lists like `'Math, Physics'` in one box.", "Makes searching, filtering, and counting values cleanly possible in SQL."],
              ["2NF (Second Normal Form)", "Must be 1NF, plus every non-key column must depend on the *entire* Primary Key (matters when PK combines 2 columns).", "Stops copying `student_name` endlessly inside a `(student_id, course_id)` enrollment table."],
              ["3NF (Third Normal Form)", "Must be 2NF, plus non-key columns cannot depend on *other* non-key columns.", "Moves `department_head` out of `employees` into its own `departments` table."],
              ["BCNF (Boyce-Codd NF)", "Every determining column (or combination) must be a valid Candidate Key.", "Tightens rare overlapping key edge cases beyond 3NF."]
            ]
          },
          callout: {
            type: "tip",
            title: "When Intentional Denormalization Makes Sense",
            text: "Most live apps normalize cleanly up to **3NF**. Occasionally for heavy read dashboards—like showing a cached `comment_count` integer directly on each article row—engineers deliberately copy one summary value (**Denormalization**) to avoid counting 10,000 comments on every homepage load."
          },
          keyTakeaways: [
            "Model `Many-to-Many` links using a clean middle join table.",
            "Follow **1NF -> 2NF -> 3NF** to store every fact in exactly one place and avoid duplicate update bugs."
          ]
        }
      ]
    },
    {
      slug: "writing-practical-sql-queries",
      subjectSlug: "dbms",
      chapterNumber: "03",
      title: "Writing Practical SQL & Joining Tables",
      subtitle: "Retrieving, filtering, combining, and summarizing real data with clean SQL.",
      readTime: "2 min read",
      difficulty: "Beginner",
      summary: "Learn everyday SQL commands—`SELECT`, `WHERE`, `INNER JOIN` vs `LEFT JOIN`, and `GROUP BY` summaries—with clear examples explained line by line.",
      sections: [
        {
          heading: "1. Filtering, Combining Tables & Summarizing",
          id: "sql-queries-practice",
          content: [
            "**SQL (Structured Query Language)** is declarative: you describe *what* answer you want, and the database figures out *how* to fetch it efficiently.",
            "When combining rows across two tables, remember the key difference between `INNER JOIN` (keeps rows only when *both* tables have a match) and `LEFT JOIN` (keeps *all* rows from the left table even if they have zero matching rows on the right—like listing every registered customer alongside total orders, showing `NULL`/`0` for people who have not ordered yet)."
          ],
          codeSnippet: {
            language: "sql",
            code: `-- Find total spending for all customers who placed completed orders over $20
SELECT
    u.user_id,
    u.name,
    COUNT(o.order_id) AS order_count,
    COALESCE(SUM(o.total), 0) AS lifetime_spend
FROM users u
LEFT JOIN orders o
    ON u.user_id = o.user_id AND o.status = 'completed'
GROUP BY u.user_id, u.name
HAVING COALESCE(SUM(o.total), 0) > 20
ORDER BY lifetime_spend DESC
LIMIT 10;`,
            caption: "A practical analytics query: `WHERE` filters individual rows before grouping; `HAVING` filters grouped totals afterward."
          },
          callout: {
            type: "note",
            title: "How That SQL Runs Step by Step",
            text: "1. `FROM users` starts with every user. 2. `LEFT JOIN orders` attaches matching completed orders without dropping users with zero orders. 3. `GROUP BY` collapses rows per customer so `COUNT` and `SUM` calculate totals. 4. `HAVING` keeps customers over `$20`. 5. `ORDER BY` + `LIMIT 10` returns the top 10."
          },
          keyTakeaways: [
            "Use `INNER JOIN` when both sides must match, and `LEFT JOIN` to keep unmatched rows from your primary table.",
            "Filter raw rows with `WHERE` before grouping; filter aggregated results (`SUM`, `COUNT`) with `HAVING` afterward."
          ]
        },
        {
          heading: "2. Common SQL Pitfalls to Avoid on Real Tables",
          id: "sql-pitfalls",
          content: [
            "Three subtle mistakes trip up beginners constantly: forgetting `NULL` does not match `=` (`WHERE email != NULL` fails silently—always write `IS NULL` or `IS NOT NULL`), running an `UPDATE` or `DELETE` without verifying a `WHERE` filter first, and writing ambiguous shared column names (`id`) across joined tables without table aliases (`u.id` vs `o.id`). Try formatting or validating SQL syntax cleanly in our browser-based [SQL Formatter](/developer-tools/database-sql/sql-formatter) and [SQL Query Validator](/developer-tools/database-sql/sql-query-validator)."
          ]
        }
      ]
    },
    {
      slug: "transactions-acid-indexing-internals",
      subjectSlug: "dbms",
      chapterNumber: "04",
      title: "Indexing Speed, ACID Transactions & Concurrency",
      subtitle: "How B-Tree indexes find needles in haystacks in milliseconds—and how ACID prevents partial updates.",
      readTime: "2 min read",
      difficulty: "Advanced",
      summary: "Understand how B-Tree indexes accelerate reads (and slow down writes slightly), master all four ACID guarantees, and see how isolation levels prevent race bugs.",
      sections: [
        {
          heading: "1. Why Indexes Speed Up Reads—And Their Cost",
          id: "btree-hash-indexes",
          content: [
            "Without an index, looking up `WHERE email = 'sam@site.com'` in a 10-million-row `users` table forces a **Sequential Scan**: reading every single row from 1 to 10,000,000 (`O(N)`).",
            "Adding a **B-Tree Index** creates a sorted, multi-level directory tree (much like alphabetical tabs and a textbook back index). Finding Sam among 10 million rows takes only ~3–4 balanced tree hops (`O(log N)`)—finishing in under a millisecond! (**Hash Indexes** work even faster for exact `=` checks, though B-Trees handle ranges like `price > 50` and `ORDER BY` sorting too.)",
            "• **Tradeoff / Limitation:** Every index takes extra disk space and must be updated whenever you `INSERT`, `UPDATE`, or `DELETE` rows. Create indexes thoughtfully on Primary Keys, Foreign Keys, and heavily searched columns—not blindly on every single column."
          ]
        },
        {
          heading: "2. ACID Guarantees & Isolation Levels",
          id: "acid-transactions",
          content: [
            "Imagine transferring `$100` from Alice to Bob (`UPDATE accounts SET balance = balance - 100` followed by `+ 100`). Wrapping both steps inside `BEGIN ... COMMIT` activates four **ACID** guarantees:",
            "• **Atomicity (All or Nothing):** If the second step fails or power drops, the database rolls back step one cleanly so `$100` never vanishes.",
            "• **Consistency:** Constraints (`balance >= 0`, Foreign Keys) stay intact before and after the transaction.",
            "• **Isolation:** Keeps concurrent shoppers or transfers from reading half-finished changes (**Dirty Reads**) or overwriting each other simultaneously using row locks or **MVCC** (giving each reader a consistent snapshot).",
            "• **Durability:** Once `COMMIT` returns success, changes are written safely to a crash-proof Write-Ahead Log (`WAL`) on disk."
          ],
          keyTakeaways: [
            "**B-Tree Indexes** shrink searches from `O(N)` full scans to `O(log N)` lookups—at a small write/storage cost.",
            "Wrap multi-step changes in **ACID transactions** (`BEGIN / COMMIT / ROLLBACK`) so partial crashes never leave corrupt totals."
          ]
        }
      ]
    }
  ],
  comparisons: [
    {
      title: "SQL (Relational) vs. NoSQL (Document / Key-Value)",
      headers: ["Dimension", "Relational / SQL (PostgreSQL, MySQL)", "NoSQL (MongoDB, Redis, DynamoDB)"],
      rows: [
        ["Schema Structure", "Strict typed tables and explicit Foreign Key checks.", "Flexible JSON documents or simple key-value pairs."],
        ["Complex Queries", "Unmatched for multi-table `JOIN`s and ad-hoc analytics.", "Fast simple lookups by ID; multi-collection joins are slower or manual."],
        ["Transaction Safety", "Strong ACID guarantees built in by default.", "Varies (often prioritizes horizontal scale & eventual consistency)."],
        ["When to Choose", "Default choice for accounts, orders, billing, SaaS, and structured apps.", "Extreme cache speed (Redis), unstructured event logs, or simple key lookup scale."]
      ]
    }
  ],
  exercises: [
    {
      title: "Exercise 01: Normalize a Messy Orders Spreadsheet to 3NF",
      difficulty: "Beginner",
      objective: "Take a single flat spreadsheet with columns `(order_id, customer_name, customer_email, item_names, item_prices, shipping_city)` and split it cleanly into normalized tables.",
      steps: [
        "Separate customers into `customers(customer_id PK, name, email UNIQUE)` so addresses and names are stored once.",
        "Create `products(product_id PK, title, price)` and `orders(order_id PK, customer_id FK, shipping_city, created_at)`.",
        "Solve multiple items per order (1NF fix) by adding an `order_items(order_item_id PK, order_id FK, product_id FK, quantity, unit_price_at_purchase)` table."
      ],
      solutionHints: "Notice storing `unit_price_at_purchase` inside `order_items` ensures raising a product's future price never alters last year's historical receipts!"
    },
    {
      title: "Exercise 02: Inspect a Query Plan with `EXPLAIN`",
      difficulty: "Intermediate",
      objective: "Test the speed difference of a B-Tree index using free SQLite or PostgreSQL.",
      steps: [
        "Generate 100,000 sample rows in an `events` table with an unindexed `user_email` column.",
        "Run `EXPLAIN ANALYZE SELECT * FROM events WHERE user_email = 'test500@example.com';` and observe `Seq Scan`.",
        "Run `CREATE INDEX idx_events_email ON events(user_email);` and re-run `EXPLAIN ANALYZE` to see `Index Scan` drop execution time dramatically."
      ]
    }
  ],
  faqs: [
    {
      question: "Should beginners start with PostgreSQL, MySQL, or MongoDB?",
      answer: "Start with **PostgreSQL** (or local **SQLite** to practice zero-setup queries in minutes). Learning clean relational modeling and SQL teaches skills that carry across nearly every backend language, analytics role, and system design interview."
    },
    {
      question: "Do indexes slow down a database?",
      answer: "Indexes speed up `SELECT` reads tremendously, yet slightly slow down `INSERT`, `UPDATE`, and `DELETE` operations because the database must keep the index tree sorted too. Only index columns you actually filter, join, or sort by frequently."
    }
  ],
  externalReferences: [
    { title: "PostgreSQL Official Documentation", type: "Official Docs" },
    { title: "Use The Index, Luke! (SQL Indexing Guide)", type: "Book" },
    { title: "SQLite Query Planner Overview", type: "Official Docs" }
  ]
};
