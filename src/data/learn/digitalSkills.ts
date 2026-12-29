import { LearnSubject } from "./types";

export const digitalSkillsSubject: LearnSubject = {
  slug: "digital-skills",
  title: "Digital Skills: Visual Systems, No-Code & AI Productivity",
  shortTitle: "Digital Skills",
  domain: "Applied Engineering & Careers",
  tagline: "Create publication-quality visuals, structure clear AI prompts, and automate repetitive tasks without hiring agencies or writing heavy code.",
  description: "Practical, high-leverage digital skills for creators, solo founders, students, and operators. Learn editorial design discipline in Canva/Figma, build reusable personal brand design tokens, master structured AI prompting and verification, and connect everyday no-code databases and automations.",
  kicker: "Creative Leverage",
  accentColor: "border-l-purple-600 dark:border-l-purple-400",
  badge: "Curriculum",
  estimatedPace: "~8 min reading · 4 Sections (Self-paced practice optional)",
  totalChapters: 4,
  whatYouWillLearn: [
    "Why typographic restraint, clean grids, and generous whitespace beat decorative clutter",
    "Defining reusable Personal Brand Design Tokens (3 colors, 2 fonts, consistent spacing)",
    "Structuring effective AI prompts with role context, examples, and accuracy guardrails",
    "Connecting forms, Notion/Airtable databases, and automated Zapier/Make workflows cleanly",
  ],
  prerequisites: [
    "Everyday familiarity with web tools (Google Docs, Canva, Notion, or spreadsheets)",
  ],
  realWorldApplications: [
    {
      domain: "Digital Publications, Slides & Social Graphics",
      application: "Designing crisp YouTube thumbnails, Pinterest pins, newsletter headers, and pitch decks fast using locked brand templates.",
    },
    {
      domain: "Solo Founder & Creator Operations",
      application: "Routing client intake forms automatically into Notion trackers, calendar invites, and slack/email alerts in seconds.",
    },
  ],
  chapters: [
    {
      slug: "canva-visual-design-systems",
      subjectSlug: "digital-skills",
      chapterNumber: "01",
      title: "Visual Layout & Editorial Design Restraint",
      subtitle: "Making slides, pins, and web graphics look crafted—not noisy or obviously template-generated.",
      readTime: "2 min read",
      difficulty: "Beginner",
      summary: "Learn four quiet design rules—limited type pairing, clear visual hierarchy, aligned margins, and whitespace—that turn ordinary Canva layouts sharp.",
      sections: [
        {
          heading: "1. Restraint Separates Clean Design From Clutter",
          id: "minimalist-design",
          content: [
            "When beginners open Canva or PowerPoint, empty white space often feels intimidating—so people fill corners with neon gradient blobs, four mismatched script fonts, heavy drop shadows, and scattered stickers. Ironically, piling on decorations is what instantly signals amateur work.",
            "Respectable editorial publications win through calm **restraint**:",
            "• **1. Two-Typeface Maximum:** Pair *one* expressive headline font (say a crisp editorial Serif) with *one* super-readable Sans-serif body font—and vary size and weight (`Bold` vs `Regular`) for hierarchy rather than adding new fonts.",
            "• **2. Clear Focal Hierarchy:** A viewer's eye should know in one second what to read first (Title), second (Subtitle/Visual), and third (Small caption/CTA).",
            "• **3. Snap-to-Grid Alignment & Breathing Room:** Turn on ruler guides so left edges line up like razor lines, and keep generous outer margins—whitespace makes text effortless to scan."
          ]
        },
        {
          heading: "2. Practical Layout Check Before Exporting Any Asset",
          id: "pre-export-layout-check",
          content: [
            "Before downloading a social carousel, flyer, or slide deck, zoom out to `25%` thumbnail size and ask three concrete questions:",
            "• **Does text survive mobile compression?** Body captions below `14px` equivalent or thin italics over textured photos become unreadable on phones. Use solid neutral panels or subtle darkening scrims behind text.",
            "• **Is contrast genuinely comfortable?** Test text colors against card backgrounds using our browser-based [Color Contrast Checker](/developer-tools/frontend-css/color-contrast-checker) so light-blue or muted gray labels stay legible.",
            "• **Do elements share predictable margins?** Consistent `24px–32px` outer breathing room signals craft immediately without needing decorative stickers. Explore more visual workflow tips in our [Canva AI & Magic Studio guide](/articles/canva-magic-studio-review)."
          ],
          keyTakeaways: [
            "Stick to **2 fonts**, clear headline-to-body size contrast, sharp edge alignment, and generous empty margins.",
            "Verify thumbnail legibility at `25%` zoom and check foreground-background contrast before exporting."
          ]
        }
      ]
    },
    {
      slug: "personal-brand-design-tokens",
      subjectSlug: "digital-skills",
      chapterNumber: "02",
      title: "Personal Branding Systems & Reusable Design Tokens",
      subtitle: "Treating your personal online identity like a clean software system instead of improvising every post.",
      readTime: "2 min read",
      difficulty: "Beginner",
      summary: "Define a durable 3-layer palette (Canvas, Ink, Single Accent), lock reusable asset templates, and keep visuals cohesive across platforms.",
      sections: [
        {
          heading: "1. Defining Your 3-Color & Token System",
          id: "brand-tokens",
          content: [
            "A personal brand is not just a cute monogram—it is the instant sense of clarity people feel when bumping into your newsletter, GitHub profile, slide deck, or storefront.",
            "Eliminate daily color guesswork by choosing four fixed **Design Tokens** once and saving them in Canva, Figma, and CSS:",
            "• **Canvas Background (60–70% of space):** Warm off-white (`#FAFAFA`) or deep slate (`#0B0D13`) instead of jarring pure neon backdrops.",
            "• **Primary Ink & Muted Ink:** Near-black charcoal (`#12141A`) for crisp text plus calm neutral gray (`#6B7280`) for captions and dates.",
            "• **Single Signature Accent (5–10% max):** One crisp amber, blue, or forest accent reserved strictly for key buttons, category markers, or callouts."
          ]
        },
        {
          heading: "2. Reusing Tokens Across Websites, Slides & Social Graphics",
          id: "reusing-tokens-cross-platform",
          content: [
            "Once your hex palette, two bundled fonts, and spacing scale are documented in a one-page spec, reusing them removes hours of decision fatigue across tools. In CSS, those same choices map straight to `:root` custom properties (`--bg-surface`, `--text-primary`, `--accent-primary`) generated via tools like our [CSS Boilerplate Generator](/developer-tools/generators/css-boilerplate-generator) or explored interactively in the [Color Palette Generator](/developer-tools/frontend-css/color-palette-generator).",
            "In visual suites such as Canva or Figma, saving those exact swatches and headline/body presets inside a locked Brand Kit guarantees your presentation slides, promotional flyers, and web pages feel unified—an approach covered deeply in our [Personal Design Systems essay](/articles/personal-branding-ui-design-systems) and [custom Canva design services](/services/canva-templates)."
          ],
          keyTakeaways: [
            "Save fixed **Canvas, Ink, and Accent hex codes** once so every thumbnail, PDF, and webpage immediately feels unmistakably yours.",
            "Sync identical color and font roles across CSS stylesheets and visual template kits."
          ]
        }
      ]
    },
    {
      slug: "structured-ai-prompting-verification",
      subjectSlug: "digital-skills",
      chapterNumber: "03",
      title: "Structured AI Prompting & Fact-Checking Workflows",
      subtitle: "Getting clear, tailored results from Claude, ChatGPT, and Gemini—while catching subtle AI mistakes.",
      readTime: "2 min read",
      difficulty: "Intermediate",
      summary: "Move beyond vague one-line prompts using the Context-Task-Format-Example pattern, and apply human fact-checking before publishing anything.",
      sections: [
        {
          heading: "1. Four Ingredients of a Reliable Prompt",
          id: "prompt-framework",
          content: [
            "Asking `'Write me a study guide about Cloud Computing'` gives bland, generic textbook fluff. Treat prompting like briefing a smart junior assistant who has zero context about your standards:",
            "• **1. Audience & Voice:** Who is reading, and how should it sound? (*'Explain to a visual beginner using plain everyday words and short sentences.'*)",
            "• **2. Clear Task & Boundaries:** Exactly what to cover—and what to leave out.",
            "• **3. Concrete Output Shape:** Ask for structured sections, a 3-column comparison table, or a numbered step list.",
            "• **4. Few-Shot Example:** Pasting 1 short paragraph showing the exact tone you want beats ten adjectives trying to describe style."
          ],
          callout: {
            type: "warning",
            title: "Never Skip Verification on Facts, Numbers & Code",
            text: "AI tools write fluent prose even when inventing statistics, broken library flags, or fake URLs. Always run generated code yourself, double-check quoted numbers against primary sources, and edit outputs into your own authentic voice."
          }
        },
        {
          heading: "2. Turning Weak One-Liners Into Reliable Prompts (Example)",
          id: "prompt-before-after-example",
          content: [
            "Notice how concrete constraints transform output quality immediately:",
            "• **Weak input:** *'Summarize how REST APIs work for my blog.'* (Produces vague generic paragraphs anyone could skip.)",
            "• **Structured input:** *'Explain how a browser requests data from a REST API to a non-technical project manager. Cover GET vs. POST using a restaurant kitchen analogy, keep total length under 180 words, avoid database jargon, and end with a 2-row comparison table.'*",
            "If an integration expects structured JSON rather than prose, validate returned payloads locally with our [JSON Validator](/developer-tools/json-validator) and read our deeper [Better AI Prompts guide](/articles/how-to-write-better-ai-prompts)."
          ],
          keyTakeaways: [
            "Provide **Audience, Clear Constraints, Format, and 1 Example** inside important prompts.",
            "Treat AI drafts as fast starting clay—always verify facts, run code, and edit out robotic filler phrases."
          ]
        }
      ]
    },
    {
      slug: "no-code-databases-automation",
      subjectSlug: "digital-skills",
      chapterNumber: "04",
      title: "No-Code Databases, Forms & Safe Workflow Automation",
      subtitle: "Connecting Notion, Airtable, Tally forms, and Zapier/Make webhooks to save hours of manual copy-pasting.",
      readTime: "2 min read",
      difficulty: "Intermediate",
      summary: "Think in clean Triggers -> Filters -> Actions, structure relational Notion/Airtable bases cleanly, and guard automated workflows against silent failures.",
      sections: [
        {
          heading: "1. Designing Reliable Automations (Trigger -> Check -> Action)",
          id: "nocode-automation",
          content: [
            "Every clean automation in tools like **Zapier**, **Make**, or **n8n** follows one simple chain: **Trigger** (*New form entry arrives*) -> **Filter / Transform** (*Format date cleanly and check email is not blank*) -> **Action** (*Create row in Notion/Airtable + send Slack/email alert*).",
            "Follow two golden rules before turning workflows on: **1. Never automate a messy process**—simplify your checklist on paper first, and **2. Add error notifications & idempotency checks** (for example checking whether an email already exists before blindly creating duplicate customer records or firing endless notification loops!)."
          ]
        },
        {
          heading: "2. Structuring No-Code Databases & Testing Failure Modes",
          id: "nocode-schema-edges",
          content: [
            "Most broken Notion or Airtable workflows trace back to messy column types rather than platform bugs. Store dates strictly in Date fields (never mixed strings like `'next Tuesday'`), separate multi-value tags into normalized option fields, and keep raw form payloads clearly distinct from processed status flags (`New`, `Reviewed`, `Archived`).",
            "Before connecting real user traffic, test three concrete edge cases manually: **missing optional fields** (ensure blank phone numbers don't break webhook templates), **special characters** (quotes, commas, or `#` inside inputs), and **rate limits or timeouts** when external APIs stall temporarily. When exchanging spreadsheet or JSON records between tools, test exports cleanly with our [CSV to JSON](/developer-tools/csv-to-json) or [Environment Variable Formatter](/developer-tools/generators/env-formatter) utilities."
          ],
          keyTakeaways: [
            "Structure Notion/Airtable databases with clean single-purpose columns just like relational tables.",
            "Test automations with realistic edge cases (missing fields, duplicate submissions) and always log failures."
          ]
        }
      ]
    }
  ],
  comparisons: [
    {
      title: "No-Code Automation vs. Custom Code Scripts",
      headers: ["Situation", "No-Code (Notion, Zapier, Airtable)", "Custom Code (Next.js API, Python Script)"],
      rows: [
        ["Connecting SaaS tools quickly (Form -> Email -> CRM)", "Winner: built and live in 20 minutes cleanly.", "Overkill unless extreme customization or volume is needed."],
        ["High volume (100k+ monthly events) or sensitive custom auth", "Gets expensive quickly per task and hits connector limits.", "Winner: total control, fraction of per-run cost, clean versioned Git tests."]
      ]
    }
  ],
  exercises: [
    {
      title: "Exercise 01: Create Your 4-Token Personal Brand Sheet",
      difficulty: "Beginner",
      objective: "Build a tiny 1-page brand reference card in Canva or Figma you can reuse on every future cover image or slide deck.",
      steps: [
        "Pick 1 warm background hex, 1 dark ink hex, and 1 calm accent hex (verify accessible text contrast cleanly!).",
        "Pick 1 Serif display font + 1 Sans body font and save 3 sample sizes (`Title`, `Subhead`, `Body`).",
        "Design 1 crisp slide cover and 1 social post card applying only those tokens."
      ]
    },
    {
      title: "Exercise 02: Sketch an Intake Automation With Error Guardrails",
      difficulty: "Intermediate",
      objective: "Map out a contact/lead workflow cleanly before building it.",
      steps: [
        "Write out Trigger (`Form submitted`), Filter (`Reject empty message or obvious spam`), and Actions (`Upsert row in Airtable`, `Send summary alert`).",
        "Note what happens if Airtable is temporarily down—where does the failed event retry?"
      ]
    }
  ],
  faqs: [
    {
      question: "Can non-coders genuinely build real digital tools with No-Code and AI?",
      answer: "Yes! Combining clean structured databases (Airtable/Notion), form builders, payment checkouts, and thoughtful AI prompting lets solo operators launch directories, newsletters, intake portals, and paid digital kits cleanly before ever hiring developers."
    },
    {
      question: "What makes a digital template actually feel premium to buyers?",
      answer: "Clarity and calm aesthetics: clean spacing, intuitive instructions inside the first view, realistic example entries (never messy empty placeholders), and saving users genuine setup hours."
    }
  ],
  relatedArticleSlugs: ["canva-magic-studio-review", "personal-branding-ui-design-systems", "pinterest-visual-systems"],
  externalReferences: [
    { title: "Canva Design School: Typography & Layout Basics", type: "Official Docs" },
    { title: "Refactoring UI (Practical Visual Design Tips)", type: "Book" },
    { title: "Anthropic Prompt Engineering Overview", type: "Official Docs" }
  ]
};
