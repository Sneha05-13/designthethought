import {
  formatByteCount,
  JsonSyntaxErrorDetails,
  parseJsonWithDetails,
} from "./jsonTools";

export type MockFieldTypeId =
  | "fullName"
  | "firstName"
  | "lastName"
  | "email"
  | "phone"
  | "username"
  | "age"
  | "gender"
  | "address"
  | "city"
  | "country"
  | "company"
  | "jobTitle"
  | "websiteUrl"
  | "uuid"
  | "boolean"
  | "date"
  | "timestamp"
  | "number"
  | "text";

export interface MockFieldTypeDefinition {
  id: MockFieldTypeId;
  label: string;
  defaultKey: string;
  aliases: string[];
}

export interface MockSchemaPreset {
  id: "users" | "products" | "employees" | "orders" | "blog-posts";
  label: string;
  description: string;
  schema: Record<string, unknown>;
}

export const MAX_MOCK_RECORD_COUNT = 500;

export const MOCK_FIELD_TYPES: MockFieldTypeDefinition[] = [
  { id: "fullName", label: "Full Name", defaultKey: "name", aliases: ["fullname", "name"] },
  { id: "firstName", label: "First Name", defaultKey: "firstName", aliases: ["firstname"] },
  { id: "lastName", label: "Last Name", defaultKey: "lastName", aliases: ["lastname"] },
  { id: "email", label: "Email", defaultKey: "email", aliases: ["email", "emailaddress"] },
  { id: "phone", label: "Phone Number", defaultKey: "phone", aliases: ["phone", "phonenumber"] },
  { id: "username", label: "Username", defaultKey: "username", aliases: ["username", "user", "handle"] },
  { id: "age", label: "Age", defaultKey: "age", aliases: ["age"] },
  { id: "gender", label: "Gender", defaultKey: "gender", aliases: ["gender"] },
  { id: "address", label: "Address", defaultKey: "address", aliases: ["address", "streetaddress"] },
  { id: "city", label: "City", defaultKey: "city", aliases: ["city"] },
  { id: "country", label: "Country", defaultKey: "country", aliases: ["country"] },
  { id: "company", label: "Company", defaultKey: "company", aliases: ["company", "organization"] },
  { id: "jobTitle", label: "Job Title", defaultKey: "jobTitle", aliases: ["jobtitle", "role", "title"] },
  { id: "websiteUrl", label: "Website URL", defaultKey: "website", aliases: ["websiteurl", "website", "url"] },
  { id: "uuid", label: "UUID", defaultKey: "id", aliases: ["uuid", "id", "guid"] },
  { id: "boolean", label: "Boolean", defaultKey: "isActive", aliases: ["boolean", "bool"] },
  { id: "date", label: "Date", defaultKey: "date", aliases: ["date"] },
  { id: "timestamp", label: "Timestamp", defaultKey: "createdAt", aliases: ["timestamp", "datetime", "iso"] },
  { id: "number", label: "Random Number", defaultKey: "amount", aliases: ["number", "randomnumber", "int", "integer", "float"] },
  { id: "text", label: "Text / Description", defaultKey: "description", aliases: ["text", "description", "sentence", "summary"] },
];

export const MOCK_SCHEMA_PRESETS: MockSchemaPreset[] = [
  {
    id: "users",
    label: "Users",
    description: "User profiles with UUID, contact details, location, and activity flag.",
    schema: {
      id: "uuid",
      name: "fullName",
      username: "username",
      email: "email",
      age: "age",
      city: "city",
      country: "country",
      isActive: "boolean",
      joinedAt: "date",
    },
  },
  {
    id: "products",
    label: "Products",
    description: "Catalog items with SKU UUID, company brand, pricing number, and description.",
    schema: {
      id: "uuid",
      vendor: "company",
      summary: "text",
      price: "number",
      inStock: "boolean",
      website: "websiteUrl",
      updatedAt: "timestamp",
    },
  },
  {
    id: "employees",
    label: "Employees",
    description: "Team directory with split names, role title, work email, and start date.",
    schema: {
      employeeId: "uuid",
      firstName: "firstName",
      lastName: "lastName",
      email: "email",
      jobTitle: "jobTitle",
      company: "company",
      phone: "phone",
      city: "city",
      hireDate: "date",
    },
  },
  {
    id: "orders",
    label: "Orders",
    description: "E-commerce order records with customer details, shipping address, and timestamps.",
    schema: {
      orderId: "uuid",
      customerName: "fullName",
      customerEmail: "email",
      shippingAddress: "address",
      city: "city",
      country: "country",
      quantity: "number",
      isPaid: "boolean",
      orderedAt: "timestamp",
    },
  },
  {
    id: "blog-posts",
    label: "Blog Posts",
    description: "Editorial feed items with author info, canonical URL, summary text, and publish timestamp.",
    schema: {
      id: "uuid",
      author: "fullName",
      authorHandle: "username",
      excerpt: "text",
      sourceUrl: "websiteUrl",
      published: "boolean",
      publishedDate: "date",
      updatedAt: "timestamp",
    },
  },
];

const FIRST_NAMES = [
  "Maya", "Liam", "Noah", "Sofia", "Aria", "Ethan", "Chloe", "Lucas",
  "Nadia", "Mateo", "Elena", "Julian", "Priya", "Owen", "Hannah", "Caleb",
  "Zara", "Isaac", "Nora", "Daniel", "Rohan", "Clara", "Leo", "Meera",
  "Samuel", "Tessa", "Victor", "Layla", "David", "Amara", "Henry", "Kiran",
  "Audrey", "Adrian", "Sana", "Felix", "Grace", "Tariq", "Lydia", "Aarav",
];

const LAST_NAMES = [
  "Lin", "Patel", "Alvarez", "Mercer", "Kowalski", "Brooks", "Nair", "Bennett",
  "Tanaka", "Morales", "Fischer", "Reyes", "Choudhary", "Hayes", "Lindqvist", "Carter",
  "Singh", "Foster", "Okafor", "Kim", "Diaz", "Walker", "Bhatt", "Houghton",
  "Rossi", "Park", "Wallace", "Mehta", "Sullivan", "Navarro", "Sharma", "Coleman",
  "Chen", "Rivera", "Bauer", "Griffin", "Kulkarni", "Dawson", "Nguyen", "Price",
];

const EMAIL_DOMAINS = [
  "example.com",
  "maildemo.dev",
  "testinbox.org",
  "sampleapp.io",
  "demo-org.net",
];

const GENDERS = ["Female", "Male", "Non-binary"];

const STREET_NAMES = [
  "Oakridge", "Maple", "Cedar", "Pineview", "Harbor", "Willow", "Meadowbrook",
  "Highland", "Riverbend", "Elmwood", "Summit", "Briarwood", "Lakeview", "Beacon",
  "Kensington", "Parkside", "Sycamore", "Fairview", "Crescent", "Silverstone",
];

const STREET_TYPES = ["Ave", "St", "Blvd", "Rd", "Ln", "Way", "Ct", "Dr"];

const CITIES_AND_COUNTRIES: Array<{ city: string; country: string }> = [
  { city: "Seattle", country: "United States" },
  { city: "Austin", country: "United States" },
  { city: "Chicago", country: "United States" },
  { city: "Boston", country: "United States" },
  { city: "Toronto", country: "Canada" },
  { city: "Vancouver", country: "Canada" },
  { city: "London", country: "United Kingdom" },
  { city: "Manchester", country: "United Kingdom" },
  { city: "Dublin", country: "Ireland" },
  { city: "Berlin", country: "Germany" },
  { city: "Munich", country: "Germany" },
  { city: "Amsterdam", country: "Netherlands" },
  { city: "Bengaluru", country: "India" },
  { city: "Pune", country: "India" },
  { city: "Singapore", country: "Singapore" },
  { city: "Tokyo", country: "Japan" },
  { city: "Sydney", country: "Australia" },
  { city: "Melbourne", country: "Australia" },
  { city: "Stockholm", country: "Sweden" },
  { city: "Zurich", country: "Switzerland" },
];

const COMPANY_PREFIXES = [
  "Northstar", "Harborline", "Crestview", "Silveroak", "MetricWave",
  "Clearpath", "Cloudspire", "Ironwood", "Brightleaf", "Keystone",
  "Bluebridge", "Openfield", "Sunridge", "VectorFlow", "Gridpoint",
  "Vanguard", "Lighthouse", "SignalCraft", "Summit", "Cascade",
];

const COMPANY_SUFFIXES = [
  "Systems", "Labs", "Analytics", "Technologies", "Solutions",
  "Works", "Studio", "Software", "Networks", "Group",
];

const JOB_TITLES = [
  "Software Engineer", "Frontend Developer", "Backend Engineer", "Product Designer",
  "Data Analyst", "DevOps Engineer", "QA Automation Specialist", "Engineering Manager",
  "Technical Writer", "Solutions Architect", "Site Reliability Engineer", "Product Manager",
  "Security Analyst", "UX Researcher", "Data Engineer", "Full-Stack Developer",
];

const TEXT_SUBJECTS = [
  "Modular API response", "Automated schema validation", "Cloud deployment pipeline",
  "Local dataset parsing", "Search indexing workflow", "Customer onboarding checklist",
  "Responsive dashboard layout", "Distributed caching strategy", "Order fulfillment summary",
  "Document retrieval query", "Team permissions audit", "Frontend build optimization",
];

const TEXT_VERBS = [
  "streamlines", "verifies", "improves", "accelerates", "organizes", "protects",
  "simplifies", "standardizes", "monitors", "transforms",
];

const TEXT_OUTCOMES = [
  "daily developer testing without external dependencies.",
  "structured payload consistency across client and server checks.",
  "fast iteration during early prototype and QA cycles.",
  "clean tabular exports for analytics and reporting teams.",
  "predictable error handling across edge-case inputs.",
  "reusable test fixtures across staging environments.",
  "reliable browser-side rendering on mobile and desktop screens.",
  "repeatable schema validation before production releases.",
];

const FIELD_ALIAS_MAP = new Map<string, MockFieldTypeId>();
for (const def of MOCK_FIELD_TYPES) {
  FIELD_ALIAS_MAP.set(def.id.toLowerCase(), def.id);
  for (const alias of def.aliases) {
    FIELD_ALIAS_MAP.set(alias.toLowerCase(), def.id);
  }
}

export function normalizeFieldType(rawType: string): MockFieldTypeId | null {
  const normalized = rawType.trim().toLowerCase().replace(/[\s_-]+/g, "");
  return FIELD_ALIAS_MAP.get(normalized) ?? null;
}

function randomFraction(): number {
  if (typeof globalThis.crypto !== "undefined" && globalThis.crypto.getRandomValues) {
    const arr = new Uint32Array(1);
    globalThis.crypto.getRandomValues(arr);
    return arr[0] / 4294967296;
  }
  return Math.random();
}

function randomInt(min: number, max: number): number {
  return Math.floor(randomFraction() * (max - min + 1)) + min;
}

function pickRandom<T>(items: T[]): T {
  return items[randomInt(0, items.length - 1)];
}

function createUuid(): string {
  if (typeof globalThis.crypto !== "undefined" && typeof globalThis.crypto.randomUUID === "function") {
    return globalThis.crypto.randomUUID();
  }
  const hex = Array.from({ length: 16 }, () =>
    randomInt(0, 255).toString(16).padStart(2, "0")
  );
  // Set RFC 4122 version 4 & variant bits
  const byte6 = (parseInt(hex[6], 16) & 0x0f) | 0x40;
  const byte8 = (parseInt(hex[8], 16) & 0x3f) | 0x80;
  hex[6] = byte6.toString(16).padStart(2, "0");
  hex[8] = byte8.toString(16).padStart(2, "0");
  return `${hex.slice(0, 4).join("")}-${hex.slice(4, 6).join("")}-${hex.slice(6, 8).join("")}-${hex.slice(8, 10).join("")}-${hex.slice(10, 16).join("")}`;
}

interface RecordEntropyContext {
  firstName: string;
  lastName: string;
  company: string;
  location: { city: string; country: string };
}

function createRecordContext(): RecordEntropyContext {
  const firstName = pickRandom(FIRST_NAMES);
  const lastName = pickRandom(LAST_NAMES);
  const company = `${pickRandom(COMPANY_PREFIXES)} ${pickRandom(COMPANY_SUFFIXES)}`;
  const location = pickRandom(CITIES_AND_COUNTRIES);
  return { firstName, lastName, company, location };
}

function generateFieldValue(
  type: MockFieldTypeId,
  ctx: RecordEntropyContext
): unknown {
  switch (type) {
    case "firstName":
      return ctx.firstName;
    case "lastName":
      return ctx.lastName;
    case "fullName":
      return `${ctx.firstName} ${ctx.lastName}`;
    case "username": {
      const sep = pickRandom([".", "_", ""]);
      return `${ctx.firstName.toLowerCase()}${sep}${ctx.lastName.toLowerCase()}${randomInt(10, 999)}`;
    }
    case "email": {
      const domain = pickRandom(EMAIL_DOMAINS);
      const suffix = randomInt(1, 99);
      return `${ctx.firstName.toLowerCase()}.${ctx.lastName.toLowerCase()}${suffix}@${domain}`;
    }
    case "phone":
      return `+1 (${randomInt(201, 989)}) 555-${String(randomInt(100, 999)).padStart(4, "0")}`;
    case "age":
      return randomInt(18, 74);
    case "gender":
      return pickRandom(GENDERS);
    case "address":
      return `${randomInt(100, 9890)} ${pickRandom(STREET_NAMES)} ${pickRandom(STREET_TYPES)}`;
    case "city":
      return ctx.location.city;
    case "country":
      return ctx.location.country;
    case "company":
      return ctx.company;
    case "jobTitle":
      return pickRandom(JOB_TITLES);
    case "websiteUrl": {
      const slug = ctx.company.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      const tld = pickRandom([".example.com", ".example.org", ".sample.dev"]);
      return `https://${slug}${tld}`;
    }
    case "uuid":
      return createUuid();
    case "boolean":
      return randomFraction() >= 0.5;
    case "date": {
      const now = Date.UTC(2026, 11, 24);
      const offsetDays = randomInt(0, 1095);
      const d = new Date(now - offsetDays * 86400000);
      return d.toISOString().slice(0, 10);
    }
    case "timestamp": {
      const now = Date.UTC(2026, 11, 24, 12, 0, 0);
      const offsetMs = randomInt(0, 180 * 86400) * 1000;
      return new Date(now - offsetMs).toISOString();
    }
    case "number":
      return randomInt(1, 1000);
    case "text":
      return `${pickRandom(TEXT_SUBJECTS)} ${pickRandom(TEXT_VERBS)} ${pickRandom(TEXT_OUTCOMES)}`;
  }
}

export type SchemaValidationResult =
  | { ok: true; schema: Record<string, unknown> }
  | { ok: false; error: JsonSyntaxErrorDetails };

function validateSchemaNode(
  node: unknown,
  path: string
): string | null {
  if (typeof node === "string") {
    if (!normalizeFieldType(node)) {
      const supportedPreview = MOCK_FIELD_TYPES.map((f) => f.id).join(", ");
      return `Unsupported field type "${node}" at "${path}". Supported types include: ${supportedPreview}.`;
    }
    return null;
  }

  if (Array.isArray(node)) {
    if (node.length === 0) {
      return `Array schema at "${path}" cannot be empty. Provide an element type like ["text"] or nested object template.`;
    }
    return validateSchemaNode(node[0], `${path}[0]`);
  }

  if (node !== null && typeof node === "object") {
    const entries = Object.entries(node as Record<string, unknown>);
    if (entries.length === 0) {
      return `Object schema at "${path}" is empty. Add at least one key and field type.`;
    }
    for (const [k, v] of entries) {
      const childErr = validateSchemaNode(v, path ? `${path}.${k}` : k);
      if (childErr) return childErr;
    }
    return null;
  }

  if (typeof node === "number" || typeof node === "boolean" || node === null) {
    return null;
  }

  return `Invalid schema entry at "${path}".`;
}

export function validateMockSchema(schemaText: string): SchemaValidationResult {
  const parsed = parseJsonWithDetails(schemaText);
  if (!parsed.ok) {
    return parsed;
  }

  if (
    parsed.value === null ||
    typeof parsed.value !== "object" ||
    Array.isArray(parsed.value)
  ) {
    return {
      ok: false,
      error: {
        message:
          'Schema must be a JSON object mapping field names to types, e.g. { "id": "uuid", "name": "fullName" }.',
        line: 1,
        column: 1,
        snippet: null,
      },
    };
  }

  const record = parsed.value as Record<string, unknown>;
  if (Object.keys(record).length === 0) {
    return {
      ok: false,
      error: {
        message: "Schema object is empty. Add at least one field before generating mock records.",
        line: 1,
        column: 1,
        snippet: null,
      },
    };
  }

  const nodeError = validateSchemaNode(record, "");
  if (nodeError) {
    return {
      ok: false,
      error: {
        message: nodeError,
        line: null,
        column: null,
        snippet: null,
      },
    };
  }

  return { ok: true, schema: record };
}

function buildRecordFromSchema(
  node: unknown,
  ctx: RecordEntropyContext
): unknown {
  if (typeof node === "string") {
    const resolved = normalizeFieldType(node);
    return resolved ? generateFieldValue(resolved, ctx) : node;
  }

  if (Array.isArray(node)) {
    const itemTemplate = node[0];
    const itemCount = node.length > 1 && typeof node[1] === "number"
      ? Math.max(1, Math.min(10, Math.floor(node[1])))
      : randomInt(2, 3);
    const items: unknown[] = [];
    for (let i = 0; i < itemCount; i++) {
      items.push(buildRecordFromSchema(itemTemplate, createRecordContext()));
    }
    return items;
  }

  if (node !== null && typeof node === "object") {
    const result: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(node as Record<string, unknown>)) {
      result[key] = buildRecordFromSchema(val, ctx);
    }
    return result;
  }

  return node;
}

export interface GenerateMockJsonOptions {
  schemaText: string;
  count: number;
  indent?: 2 | 4 | "compact";
  wrapperKey?: string;
}

export type GenerateMockJsonResult =
  | {
      ok: true;
      output: string;
      recordCount: number;
      fieldCount: number;
      outputBytes: number;
      formattedBytesLabel: string;
    }
  | {
      ok: false;
      error: JsonSyntaxErrorDetails;
    };

export function generateMockJson({
  schemaText,
  count,
  indent = 2,
  wrapperKey = "",
}: GenerateMockJsonOptions): GenerateMockJsonResult {
  if (!Number.isInteger(count) || count < 1 || count > MAX_MOCK_RECORD_COUNT) {
    return {
      ok: false,
      error: {
        message: `Record count must be a whole number between 1 and ${MAX_MOCK_RECORD_COUNT}.`,
        line: null,
        column: null,
        snippet: null,
      },
    };
  }

  const validation = validateMockSchema(schemaText);
  if (!validation.ok) {
    return validation;
  }

  const records = Array.from({ length: count }, () =>
    buildRecordFromSchema(validation.schema, createRecordContext())
  );

  const cleanWrapper = wrapperKey.trim();
  const payload = cleanWrapper ? { [cleanWrapper]: records } : records;
  const output =
    indent === "compact"
      ? JSON.stringify(payload)
      : JSON.stringify(payload, null, indent);

  const encoder = typeof TextEncoder !== "undefined" ? new TextEncoder() : null;
  const outputBytes = encoder ? encoder.encode(output).length : output.length;

  return {
    ok: true,
    output,
    recordCount: count,
    fieldCount: Object.keys(validation.schema).length,
    outputBytes,
    formattedBytesLabel: formatByteCount(outputBytes),
  };
}
