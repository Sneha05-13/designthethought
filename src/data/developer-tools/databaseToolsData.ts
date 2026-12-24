import type { DeveloperToolDefinition } from "../developerTools";

export const databaseSqlTools: DeveloperToolDefinition[] = [
  {
    slug: "sql-formatter",
    name: "SQL Formatter",
    shortDescription:
      "Format SELECT, JOIN, WHERE, INSERT, and CREATE statements cleanly with readable or compact layouts.",
    h1: "SQL Formatter",
    subtitle:
      "Turn dense single-line SQL queries into structured, readable clauses locally in your browser.",
    seoTitle: "SQL Formatter Online — Clean SQL Queries",
    metaDescription:
      "Format raw SQL queries cleanly in your browser with aligned SELECT, JOIN, and WHERE clauses, keyword casing, readable or compact modes, and copy.",
    category: "Database & SQL",
    categoryId: "database-sql",
    iconName: "fileCode2",
    keywords: ["sql formatter", "beautify sql", "format sql query", "sql pretty print"],
    placeholder: "select id, name, email from users where active = true order by created_at desc limit 20;",
    exampleInput:
      "select u.id, u.full_name, u.email, count(o.id) as total_orders from users u left join orders o on o.user_id = u.id where u.is_active = true and u.country = 'United States' group by u.id, u.full_name, u.email order by total_orders desc limit 25;",
    howItWorks: {
      heading: "How the SQL Formatter Processes Queries",
      paragraphs: [
        "Long analytics queries pasted from logs or application code often arrive smashed onto one unreadable line. This SQL formatter tokenizes strings, comments, identifiers, numbers, and SQL keywords so clauses like SELECT, FROM, JOIN, WHERE, GROUP BY, ORDER BY, and LIMIT align cleanly.",
        "String literals inside single quotes and SQL comments stay intact without accidental uppercasing or whitespace corruption.",
      ],
      steps: [
        "Paste raw SQL text into the editor or click Load Example.",
        "Choose Readable or Compact output and whether SQL keywords should uppercase automatically.",
        "Click Format SQL and copy the clean result.",
      ],
    },
    useCases: [
      "Unpack single-line ORM logs or slow-query traces into scannable SQL clauses during debugging.",
      "Normalize uppercase SQL keywords across hand-written database migration files.",
      "Switch multi-line SQL back into Compact mode when embedding queries inside single-line docs.",
    ],
    workedExample: {
      label: "Compressed single-line query formatted into readable SQL clauses",
      input: "select id, email from users where active = true order by id desc;",
      output: "SELECT id, email\nFROM users\nWHERE active = true\nORDER BY id DESC;",
    },
    faqs: [
      {
        question: "Does the formatter alter values inside single-quoted SQL strings?",
        answer:
          "No. Text inside quoted literals and comments is preserved verbatim while only structural spacing and optional keyword casing change.",
      },
      {
        question: "Does formatting execute my SQL against a database?",
        answer:
          "Never. Formatting happens purely via lexical tokenization inside your browser with zero database connections.",
      },
      {
        question: "Which SQL statements are supported cleanly?",
        answer:
          "Standard SELECT, JOIN, WHERE, GROUP BY, ORDER BY, INSERT, UPDATE, DELETE, and CREATE statements format cleanly across PostgreSQL, MySQL, and SQLite syntax.",
      },
    ],
    relatedSlugs: [
      "sql-query-validator",
      "sql-to-json-converter",
      "sql-insert-generator",
    ],
  },
  {
    slug: "sql-query-validator",
    name: "SQL Query Validator",
    shortDescription:
      "Check SQL queries locally for unclosed quotes, mismatched parentheses, missing clauses, and syntax issues.",
    h1: "SQL Query Validator",
    subtitle:
      "Run fast client-side SQL syntax checks to spot unbalanced parentheses, broken quotes, and missing clauses.",
    seoTitle: "SQL Query Validator — SQL Syntax Checker",
    metaDescription:
      "Run fast client-side SQL syntax checks in your browser. Catch unclosed quotes, mismatched parentheses, missing clauses, and risky un-filtered edits.",
    category: "Database & SQL",
    categoryId: "database-sql",
    iconName: "shieldCheck",
    keywords: ["sql validator", "sql syntax checker", "validate sql query"],
    placeholder: "SELECT id, email FROM users WHERE is_active = TRUE;",
    exampleInput:
      "SELECT id, full_name, email\nFROM users\nWHERE country = 'Canada'\n  AND is_active = TRUE\nORDER BY created_at DESC;",
    howItWorks: {
      heading: "What This Client-Side SQL Checker Verifies",
      paragraphs: [
        "Important limitation: this tool is a browser-based lexical and structural syntax checker—not a live SQL execution engine like PostgreSQL, MySQL, or SQLite. It cannot validate database-specific table names, column types, permissions, or dialect extensions without your database schema.",
        "Instead, it catches immediate structural bugs locally before you run queries: unclosed string literals, unclosed block comments, mismatched parentheses, duplicate commas, missing SELECT/SET/VALUES clauses, and missing WHERE filters on UPDATE or DELETE statements.",
      ],
      steps: [
        "Paste your SQL statement into the validator.",
        "Click Validate SQL to scan tokens, brackets, quotes, and primary clause structure.",
        "Inspect reported syntax errors and safety warnings before running on your database.",
      ],
    },
    useCases: [
      "Catch unclosed quotes, trailing commas, or unmatched parentheses before pasting queries into psql or MySQL.",
      "Double-check manual UPDATE or DELETE scripts for accidental missing WHERE clauses.",
      "Sanity-check AI-generated SQL queries for basic structural soundness offline.",
    ],
    workedExample: {
      label: "Spotting a missing WHERE clause warning on an UPDATE query",
      input: "UPDATE users SET is_active = FALSE;",
      output: "Syntax valid with warning: UPDATE statement has no WHERE clause and would modify every row.",
    },
    faqs: [
      {
        question: "Does passing this validator guarantee my query runs on PostgreSQL or MySQL?",
        answer:
          "No. Because there is no backend database engine here, dialect-specific functions, table existence, and column data types can only be verified by your target database server.",
      },
      {
        question: "Why does it warn on UPDATE or DELETE without WHERE?",
        answer:
          "Forgetting a WHERE filter on UPDATE or DELETE modifies or removes every row in a table—surfacing a warning helps prevent costly manual mistakes.",
      },
      {
        question: "Does it inspect multi-statement SQL scripts separated by semicolons?",
        answer:
          "Yes. Token balances and quote termination are scanned across your full snippet, while structural checks look at top-level statements.",
      },
    ],
    relatedSlugs: [
      "sql-formatter",
      "sql-insert-generator",
      "database-schema-visualizer",
    ],
  },
  {
    slug: "sql-to-json-converter",
    name: "SQL to JSON Converter",
    shortDescription:
      "Convert SQL INSERT statements or pipe-delimited SQL table output into clean, typed JSON arrays.",
    h1: "SQL to JSON Converter",
    subtitle:
      "Extract columns and values from SQL INSERT statements or structured table rows into valid JSON.",
    seoTitle: "SQL to JSON Converter — Parse SQL Rows",
    metaDescription:
      "Convert SQL INSERT statements and pipe-delimited query output into typed JSON arrays locally. Maps NULL, booleans, numbers, and escaped quotes.",
    category: "Database & SQL",
    categoryId: "database-sql",
    iconName: "fileJson",
    keywords: ["sql to json", "convert sql insert to json", "sql table to json"],
    placeholder:
      "INSERT INTO users (id, name, active) VALUES\n  (1, 'Maya Lin', TRUE),\n  (2, 'Liam Patel', FALSE);",
    exampleInput:
      "INSERT INTO employees (id, full_name, role, salary, is_active, notes)\nVALUES\n  (101, 'Maya Lin', 'Backend Engineer', 128000, TRUE, 'Joined Q1 ''26'),\n  (102, 'Noah Patel', 'Product Designer', 112500, TRUE, NULL),\n  (103, 'Sofia Alvarez', 'QA Analyst', 94000, FALSE, 'Contract completed');",
    howItWorks: {
      heading: "How SQL to JSON Parsing Works",
      paragraphs: [
        "Turning SQL seed scripts or pasted CLI query tables into mock frontend fixtures manually takes tedious find-and-replace editing. This converter parses explicit INSERT INTO ... (columns) VALUES (...), (...) statements as well as pipe-delimited table exports.",
        "SQL literals convert automatically into accurate JSON primitives: NULL becomes null, TRUE/FALSE become booleans, numeric tokens become JSON numbers, and escaped single quotes ('') unescape cleanly.",
      ],
      steps: [
        "Paste INSERT INTO statements (with column lists) or pipe-delimited table rows.",
        "Click Convert to JSON to parse rows locally.",
        "Review clear row/column errors if mismatched, then copy or download the JSON file.",
      ],
    },
    useCases: [
      "Convert SQL migration seed INSERT files into JSON mocks for frontend unit tests.",
      "Turn terminal psql or sqlite3 pipe-delimited table output into structured JSON arrays.",
      "Preserve native types (numbers, booleans, null) instead of turning everything into plain strings.",
    ],
    workedExample: {
      label: "SQL INSERT row converted into typed JSON record",
      input: "INSERT INTO tags (id, label, active) VALUES (7, 'SQL', TRUE);",
      output: '[\n  {\n    "id": 7,\n    "label": "SQL",\n    "active": true\n  }\n]',
    },
    faqs: [
      {
        question: "Why must INSERT statements include explicit column names?",
        answer:
          "Statements without a column list (INSERT INTO users VALUES (...)) omit property keys, so explicit columns like INSERT INTO users (id, name) are required to build JSON keys.",
      },
      {
        question: "How are escaped single quotes and NULL values handled?",
        answer:
          "SQL doubled single quotes ('') become standard quotes inside JSON strings, and SQL NULL keywords become JSON null values.",
      },
      {
        question: "What terminal table formats work with this converter?",
        answer:
          "Markdown or ASCII pipe-delimited tables from psql, sqlite3, or MySQL with a header row and optional separator row (|---|---|) parse cleanly into objects.",
      },
    ],
    relatedSlugs: [
      "sql-insert-generator",
      "sql-formatter",
      "json-formatter",
    ],
  },
  {
    slug: "sql-insert-generator",
    name: "SQL INSERT Generator",
    shortDescription:
      "Convert JSON object records into safely escaped SQL INSERT INTO statements with copy and .sql download.",
    h1: "SQL INSERT Statement Generator",
    subtitle:
      "Define your table name and columns, supply sample JSON records, and export safe multi-row SQL INSERTs.",
    seoTitle: "SQL INSERT Generator — JSON to SQL Rows",
    metaDescription:
      "Generate safely escaped SQL INSERT INTO statements from JSON records in your browser. Supports custom column order, NULL values, and .sql download.",
    category: "Database & SQL",
    categoryId: "database-sql",
    iconName: "spreadsheet",
    keywords: ["sql insert generator", "json to sql insert", "generate sql insert"],
    placeholder: '[{"id": 1, "name": "Maya", "active": true}]',
    exampleInput:
      '[\n  { "id": 1, "name": "Maya Lin", "email": "maya@example.com", "department": "R&D", "is_active": true },\n  { "id": 2, "name": "Liam O\'Connor", "email": "liam@example.com", "department": "Design", "is_active": true },\n  { "id": 3, "name": "Nadia Brooks", "email": "nadia@example.com", "department": null, "is_active": false }\n]',
    howItWorks: {
      heading: "Generating Safe SQL INSERT Scripts",
      paragraphs: [
        "Hand-writing seed scripts often introduces subtle syntax breaks whenever names contain apostrophes (such as O'Connor) or optional columns contain null. This generator accepts structured JSON objects, maps chosen columns in order, and escapes single quotes automatically by doubling them ('').",
        "Switch between single multi-row VALUES batches or individual per-row INSERT statements depending on your target SQL console.",
      ],
      steps: [
        "Enter your target SQL table name and optional comma-separated column order.",
        "Paste an array of JSON records (or click Load Example).",
        "Click Generate SQL INSERTs to copy or download a .sql script.",
      ],
    },
    useCases: [
      "Convert JSON API snapshots into SQL INSERT scripts to populate local staging tables.",
      "Escape apostrophes, numbers, booleans, and null fields safely before seeding PostgreSQL or SQLite.",
      "Filter a wide JSON object down to an exact subset of target table columns.",
    ],
    workedExample: {
      label: "JSON records transformed into single-quote escaped SQL INSERT",
      input: '[{"id":1,"name":"Liam O\'Connor","active":true}]',
      output: "INSERT INTO users (id, name, active) VALUES\n  (1, 'Liam O''Connor', TRUE);",
    },
    faqs: [
      {
        question: "How are apostrophes and quotes inside text values escaped?",
        answer:
          "Standard SQL escapes a single quote inside string literals by doubling it (''). For example, O'Connor safely outputs as 'O''Connor'.",
      },
      {
        question: "Should I leave the Columns field blank or fill it in?",
        answer:
          "Leave it blank to automatically infer columns across your records, or type exact column names to control order and exclude unwanted JSON keys.",
      },
      {
        question: "Can I generate separate INSERT statements instead of one batch?",
        answer:
          "Yes. Toggle between multi-row batch VALUES and individual per-row INSERT statements before copying or downloading .sql.",
      },
    ],
    relatedSlugs: [
      "sample-sql-data-generator",
      "sql-to-json-converter",
      "sql-formatter",
    ],
  },
  {
    slug: "database-schema-visualizer",
    name: "Database Schema Visualizer",
    shortDescription:
      "Model tables, column types, primary keys, and foreign-key relations visually and export SQL DDL.",
    h1: "Database Schema Visualizer",
    subtitle:
      "Define relational tables, primary keys, and foreign keys to view entity cards, relation links, and CREATE TABLE DDL.",
    seoTitle: "Database Schema Visualizer — SQL ERD",
    metaDescription:
      "Design relational tables, column types, primary keys, and foreign-key relationships visually in your browser. Export clean CREATE TABLE SQL DDL.",
    category: "Database & SQL",
    categoryId: "database-sql",
    iconName: "network",
    keywords: ["database schema visualizer", "erd visualizer", "sql create table diagram"],
    placeholder: "",
    exampleInput: "",
    howItWorks: {
      heading: "Visualizing Tables, Keys & Foreign Relationships",
      paragraphs: [
        "Before running migrations, seeing how tables reference each other makes missing foreign keys or awkward column types obvious. Define tables, mark Primary Keys (PK) and Foreign Keys (FK) linking to parent tables, and view your schema as interactive relational cards alongside a relationship link list.",
        "Whenever you update a column or foreign key reference, the generated SQL CREATE TABLE DDL updates immediately so you can copy or download your schema definition.",
      ],
      steps: [
        "Add or select a table in the builder and edit its columns, SQL types, PK, and FK links.",
        "Inspect the live visual diagram cards and Foreign Key relation connectors.",
        "Copy or download the generated SQL DDL script.",
      ],
    },
    useCases: [
      "Sketch normalized one-to-many and many-to-many tables visually before writing ORM schemas.",
      "Document primary key and foreign key links clearly during backend architecture reviews.",
      "Generate a clean starter CREATE TABLE SQL file directly from visual table definitions.",
    ],
    workedExample: {
      label: "Orders table referencing Users primary key via Foreign Key",
      input: "orders.user_id (INT, FK -> users.id)",
      output: "CREATE TABLE orders (\n  id INT PRIMARY KEY,\n  user_id INT REFERENCES users(id)\n);",
    },
    faqs: [
      {
        question: "What does marking a column PK or FK do in the diagram?",
        answer:
          "PK highlights the table's unique primary identifier, while FK connects the column visually to a target parent table and emits a REFERENCES clause in the exported SQL DDL.",
      },
      {
        question: "Does this visualizer connect to my production database?",
        answer:
          "No. Schema modeling runs strictly in your browser tab without database credentials or network calls.",
      },
      {
        question: "Can I model composite tables or custom SQL data types?",
        answer:
          "Yes. You can add any number of columns, enter custom SQL types such as TIMESTAMPTZ, UUID, or JSONB, and export the complete DDL.",
      },
    ],
    relatedSlugs: [
      "sql-formatter",
      "sql-query-validator",
      "sample-sql-data-generator",
    ],
  },
  {
    slug: "sample-sql-data-generator",
    name: "Sample SQL Data Generator",
    shortDescription:
      "Generate varied SQL INSERT seed data for users, products, employees, orders, or custom columns.",
    h1: "Sample SQL Data Generator",
    subtitle:
      "Create realistic SQL INSERT seed scripts from ready-made table templates or custom field mappings locally.",
    seoTitle: "Sample SQL Data Generator — Seed Rows",
    metaDescription:
      "Generate varied SQL INSERT seed scripts for users, products, employees, or orders locally. Customize columns, row count, and download clean .sql.",
    category: "Database & SQL",
    categoryId: "database-sql",
    iconName: "database",
    keywords: ["sample sql data generator", "fake sql insert", "sql seed data"],
    placeholder: "",
    exampleInput: "",
    howItWorks: {
      heading: "Creating Realistic SQL Seed Scripts Locally",
      paragraphs: [
        "Testing database pagination, indexing speed, or JOIN queries feels awkward when every row contains 'test1', 'test2'. This generator produces varied names, demo emails, cities, timestamps, UUIDs, numbers, and descriptions formatted directly into escaped SQL INSERT statements.",
        "Pick Users, Products, Employees, or Orders—or customize column names and field types—to generate between 1 and 200 rows locally.",
      ],
      steps: [
        "Choose a table preset or customize the table name, column names, and field types.",
        "Select row count and batch vs. single-row INSERT formatting.",
        "Click Generate Sample SQL, then copy or download the .sql file.",
      ],
    },
    useCases: [
      "Populate local Postgres, MySQL, or SQLite development databases with 50–200 varied rows.",
      "Benchmark ORDER BY, LIKE search, and LIMIT/OFFSET pagination queries without real customer data.",
      "Create safe SQL demo fixtures free of real emails or phone numbers for screencasts and tutorials.",
    ],
    workedExample: {
      label: "Users template generating 2 safe sample INSERT rows",
      input: "Template: Users | Table: users | Rows: 2",
      output: "INSERT INTO users (id, full_name, email, is_active) VALUES\n  ('a12f...', 'Noah Brooks', 'noah.brooks@example.com', TRUE),\n  ('b83c...', 'Maya Patel', 'maya.patel@example.com', FALSE);",
    },
    faqs: [
      {
        question: "Are generated SQL strings safely escaped if names include apostrophes?",
        answer:
          "Yes. Any generated single quote is automatically doubled ('') so scripts paste into PostgreSQL, MySQL, or SQLite without breaking quotes.",
      },
      {
        question: "How is this different from the Mock JSON Generator?",
        answer:
          "Both reuse the same varied client-side field engine—Mock JSON Generator exports JSON payloads for APIs, while Sample SQL Data Generator formats SQL INSERT statements for databases.",
      },
      {
        question: "Are any real email addresses or phone numbers generated?",
        answer:
          "No. Emails use non-personal example domains and synthetic name pairs so seeded databases stay safe for local testing.",
      },
    ],
    relatedSlugs: [
      "sql-insert-generator",
      "sql-to-json-converter",
      "mock-json-generator",
    ],
  },
];
