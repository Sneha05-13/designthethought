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
    seoTitle: "SQL Formatter — Format & Beautify SQL Queries Online",
    metaDescription:
      "Format SQL queries locally with clean indentation, keyword casing, readable or compact modes, and safe handling of strings and comments.",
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
    seoTitle: "SQL Query Validator — Client-Side SQL Syntax Checker",
    metaDescription:
      "Check SQL queries for common syntax errors locally in your browser: unclosed quotes, unmatched parentheses, missing clauses, and unsafe UPDATE/DELETE warnings.",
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
    seoTitle: "SQL to JSON Converter — Parse SQL INSERTs & Tables",
    metaDescription:
      "Convert SQL INSERT statements and pipe-delimited query tables into formatted JSON locally. Handles strings, numbers, booleans, and NULL cleanly.",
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
    seoTitle: "SQL INSERT Generator — JSON Records to SQL INSERTs",
    metaDescription:
      "Generate escaped SQL INSERT INTO statements from JSON records locally in your browser. Supports multiple rows, NULL handling, copy, and .sql download.",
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
    seoTitle: "Database Schema Visualizer — Interactive ER Diagram & DDL",
    metaDescription:
      "Design relational database tables, columns, primary keys, and foreign key links visually in your browser. Inspect relationship maps and copy CREATE TABLE SQL.",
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
    seoTitle: "Sample SQL Data Generator — Create Fake SQL Seed Data",
    metaDescription:
      "Generate varied fake SQL INSERT statements for users, products, employees, and orders locally in your browser. Customize columns, record count, and download .sql.",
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
    ],
    relatedSlugs: [
      "sql-insert-generator",
      "sql-to-json-converter",
      "mock-json-generator",
    ],
  },
];
