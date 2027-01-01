import { aiTechArticles } from "./articles/aiTechArticles";
import { startupsBizArticles } from "./articles/startupsBizArticles";

export interface ArticleCodeBlock {
  language: string;
  caption?: string;
  code: string;
  output?: string;
}

export interface ArticleSubsection {
  heading: string;
  body: string[];
  list?: string[];
  codeBlock?: ArticleCodeBlock;
}

export interface ArticleTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface ArticleSection {
  heading: string;
  id: string;
  body: string[];
  callout?: {
    title: string;
    text: string;
  };
  quote?: string;
  list?: string[];
  codeBlock?: ArticleCodeBlock;
  subsections?: ArticleSubsection[];
  table?: ArticleTable;
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface EditorialArticle {
  slug: string;
  title: string;
  seoTitle?: string;
  subtitle: string;
  metaDescription?: string;
  excerpt: string;
  category: "AI & Tech" | "Startups & Biz" | "Design & Growth";
  categorySlug: "ai-tech" | "startups-biz" | "design-growth";
  readTime: string;
  publishedDate: string;
  updatedDate?: string;
  featured?: boolean;
  trending?: boolean;
  coverImage?: string;
  coverAlt: string;
  author: {
    name: string;
    role: string;
  };
  sections: ArticleSection[];
  relatedSlugs: string[];
  faqs?: ArticleFaq[];
}

export const editorialArticles: EditorialArticle[] = [
  // AI & TECH - High-Depth Editorial Publications
  ...aiTechArticles,

  // STARTUPS & BIZ - High-Depth Editorial Publications
  ...startupsBizArticles,


  // DESIGN & GROWTH
  {
    slug: "canva-magic-studio-review",
    title: "Canva AI & Magic Studio: A Practical Guide for Visual Creators",
    seoTitle: "Canva AI & Magic Studio: Strengths, Limits & Workflow Tips",
    subtitle: "Where Canva's AI features genuinely cut formatting drudgery, where default templates backfire, and how independent creators preserve distinct visual identity.",
    metaDescription: "Explore Canva Magic Studio's practical strengths and limits: Magic Switch resizing, background cleanup, brand kits, and tips to avoid repetitive template looks.",
    excerpt: "Canva's AI suite speeds up resizing, background cleanup, and rapid layout drafts, yet brand consistency and typographic hierarchy still rely on clear human art direction.",
    category: "Design & Growth",
    categorySlug: "design-growth",
    readTime: "6 min read",
    publishedDate: "November 2026",
    featured: true,
    trending: true,
    coverAlt: "Clean graphic design palette, layout rulers, and creative canvas",
    author: {
      name: "Design The Thought",
      role: "Design & Growth Desk",
    },
    relatedSlugs: ["pinterest-visual-systems", "creative-workflows-generative-design", "personal-branding-ui-design-systems"],
    sections: [
      {
        id: "the-canva-evolution",
        heading: "From Quick Templates to Automated Layout Resizing",
        body: [
          "Canva built its reputation by removing the steepest learning curves from everyday visual communication—giving teachers, solo publishers, and small teams clean grids without opening complex desktop suites. With Magic Studio, the platform shifts focus toward the tedious middle steps of digital publishing: adapting one approved layout across five social aspect ratios, cleaning messy photo edges, drafting first-pass slide outlines, and fixing awkward spacing.",
          "For small publications or solo builders juggling writing alongside distribution, those utilities save genuine afternoon hours. At the same time, treating automated tools as an art director produces instantly recognizable template clutter—making it worth separating genuinely useful time-savers from visual crutches."
        ]
      },
      {
        id: "what-works-brilliantly",
        heading: "Which Features Earn Daily Keep—and Which Feel Gimmicky",
        // TODO: Add real before/after Canva screenshots showing Magic Switch text wrapping or Magic Grab edge cleanup from an actual design you edited.
        body: [
          "In everyday editorial workflows, tools inside Canva differ sharply in practical dependability:"
        ],
        subsections: [
          {
            heading: "Magic Switch and Multi-Channel Resizing",
            body: [
              "Adapting one finished horizontal blog banner into a vertical Pinterest graphic, square social card, and presentation slide normally means dragging dozens of text layers by hand. Multi-format resizing handles the initial layout repositioning fast, leaving only quick margin checks and font-size refinements."
            ]
          },
          {
            heading: "Background Removal and Magic Grab",
            body: [
              "Isolating product silhouettes, hardware photos, or speaker portraits cleanly—plus nudging an off-center object inside a busy snapshot—solves real editorial layout friction without needing manual lasso masks."
            ]
          },
          {
            heading: "Text-to-Image Generation Inside Mixed Layouts",
            body: [
              "While built-in image prompts help mock up placeholder moods quickly, generic 3D figurines and glossy default styles stand out awkwardly in serious technical writing. Pairing clean photography, subtle paper grain, or simple geometric composition usually ages far better (also covered in our overview of [Canva inside AI Hub](/ai-hub/tools/canva))."
            ]
          }
        ],
        callout: {
          title: "Notice the Common Failure Mode",
          text: "Automated resizing rarely predicts how a long headline wraps onto two extra lines on a narrow vertical pin. Always inspect line breaks, caption contrast, and outer safe margins before exporting."
        }
      },
      {
        id: "canva-vs-dedicated-tools-table",
        heading: "When Canva Fits—and When Dedicated Design Tools Win",
        body: [
          "Picking the right canvas depends on whether speed across channels or fine craft control matters most:"
        ],
        table: {
          caption: "Comparing Canva Magic Studio Against Dedicated Design Software",
          headers: ["Workflow Need", "Canva Strength", "Where Dedicated Tools Fit Better"],
          rows: [
            ["Social pins, carousels, blog banners", "Fast reusable brand templates and instant ratio switching", "Less necessary unless custom illustration vectors are required"],
            ["UI mockups & interactive prototypes", "Rough concept slides only", "Figma for auto-layout components, tokens, and developer handoff"],
            ["Detailed photo retouching", "Quick background cleanup and lighting tweaks", "Photoshop or Affinity for pixel-level masking and color grading"],
            ["Custom logo marks & vector typography", "Starter shapes and text badges", "Illustrator or Figma for clean SVG curves and custom kerning"]
          ]
        }
      },
      {
        id: "elevating-the-visual-standard",
        heading: "How to Keep Brand Assets From Looking Generic",
        body: [
          "The real risk of popular template ecosystems is visual sameness: when thousands of blogs start from identical featured templates and default gradients, readers skim past before reading the headline. Five habits keep visual assets cohesive and unmistakably yours:",
          "Lock a strict two-font Brand Kit before opening any template—one clear heading face and one neutral body font—instead of swapping decorative scripts weekly. Restrict colors to calm paper backgrounds, deep charcoal ink, and a single restrained accent color. Strip unnecessary decorative stickers out of starter templates so whitespace guides the eye cleanly, and build three reusable master layouts for your own site covered further in our [personal design system guide](/articles/personal-branding-ui-design-systems) (or explore our [custom Canva template design](/services/canva-templates) and [website UI design services](/services/ui-design) if you prefer dedicated tailored layouts)."
        ]
      }
    ],
    faqs: [
      {
        question: "Is Canva Magic Studio practical for independent writers and educators?",
        answer: "Yes. When you spend time writing articles, tutorials, or course materials rather than specializing in visual software, features like Brand Kits, background cleanup, and quick aspect-ratio resizing cut hours of repetitive layout adjustment cleanly."
      },
      {
        question: "How can creators avoid the recognizable generic Canva template style?",
        answer: "Replace template fonts and swatches immediately with your own locked Brand Kit, delete decorative clipart badges, prioritize crisp contrast and whitespace, and keep two or three consistent custom master layouts rather than picking random trendy templates each post."
      },
      {
        question: "Can Canva completely replace Figma or Illustrator for web and brand work?",
        answer: "No. Canva excels at marketing collateral, presentations, and multi-format social graphics, whereas Figma remains essential for responsive UI component systems and vector editors remain superior for custom logo marks and print precision."
      },
      {
        question: "What should creators check before trusting AI-resized graphics for publishing?",
        answer: "Check mobile thumbnail readability at small scale, inspect wrapped headlines for awkward orphan words, confirm text contrast meets accessibility baselines, and verify no edge elements get cropped inside platform previews."
      }
    ]
  },
  {
    slug: "pinterest-visual-systems",
    title: "Designing for Pinterest: Visual Systems, Typography, and Click-Worthy Pins",
    seoTitle: "Designing for Pinterest: Typography, Ratios & Visual Systems",
    subtitle: "How to craft clear vertical graphics that stand out calmly inside high-density discovery feeds without resorting to noisy clickbait clutter.",
    metaDescription: "Learn practical Pinterest pin design: 2:3 vertical ratios, readable mobile typography, color contrast, visual hierarchy, and repeatable editorial templates.",
    excerpt: "Pinterest works like a visual search engine rather than a chronological feed. Clean 2:3 proportions, scannable headlines, and disciplined focus turn pins into steady discovery traffic.",
    category: "Design & Growth",
    categorySlug: "design-growth",
    readTime: "6 min read",
    publishedDate: "October 2026",
    featured: false,
    trending: false,
    coverAlt: "Editorial moodboard with warm color samples, typography specimens, and pin layouts",
    author: {
      name: "Design The Thought",
      role: "Design & Growth Desk",
    },
    relatedSlugs: ["canva-magic-studio-review", "creative-workflows-generative-design", "personal-branding-ui-design-systems"],
    sections: [
      {
        id: "the-visual-density-challenge",
        heading: "Why Pinterest Rewards Instant Visual Clarity Over Noise",
        body: [
          "Most social feeds give your post the full width of a phone screen for a moment. Pinterest lays dozens of competing thumbnails side by side inside a fast vertical waterfall—meaning a reader scanning for technical checklists, UI layouts, or workspace setups gives your card barely a glance while thumbing downward.",
          "Trying to win attention with neon starbursts, tiny crowded badges, or vague teaser phrases usually backfires: small mobile grids turn cluttered artwork into muddy noise. Instead, pins built around clear typographic hierarchy, high legibility, and one sharp visual focus help scanning readers decide within a second whether your article answers their search."
        ],
        quote: "On Pinterest, clarity beats novelty. If a reader cannot grasp your topic in two seconds on a phone grid, they keep scrolling."
      },
      {
        id: "three-design-pillars",
        heading: "Three Structural Rules Behind Readable Discovery Pins",
        // TODO: Add 2-3 real 2:3 vertical pin screenshots/mockups comparing cluttered vs high-contrast typography at thumbnail scale.
        body: [
          "Consistent organic reach on visual discovery platforms comes from repeatable geometry rather than reinventing graphics from zero every post:"
        ],
        list: [
          "**Respect the 2:3 vertical frame (1000 × 1500 px):** Vertical 2:3 proportions claim ideal column height without triggering awkward feed cropping. Overly tall graphics risk getting trimmed in preview grids, while square or landscape images shrink into thin overlooked strips.",
          "**Build two-tier typographic contrast:** Pair one confident headline answering the reader's core question with a short supporting line or category tag—using plain readable weights rather than hairline thin scripts that vanish on mid-range screens.",
          "**Commit to one clear focal point:** Pick one clean screenshot, structured diagram, or quiet atmospheric background. Squeezing five miniature collages onto a single card forces tiny borders that collapse at thumbnail size."
        ]
      },
      {
        id: "mobile-scanning-and-seo",
        heading: "Connecting Pin Design With Search Intent and Landing Pages",
        body: [
          "Pinterest acts closer to a visual search index than a real-time chat stream. When someone queries *\"minimalist portfolio typography\"* or *\"automated workflow checklist\"*, both visual clarity and honest contextual wording determine whether a click sticks.",
          "Make sure the headline printed directly onto your pin matches the core promise of the destination article—clickbait titles spike bounces right after load. Leave generous safe padding around outer borders so rounded UI cards and save buttons never slice off corners, zoom your canvas out to 25% before exporting to verify phone legibility, and pair strong creative systems covered in our [Canva workflow guide](/articles/canva-magic-studio-review) with crisp landing readability."
        ],
        table: {
          caption: "Pin Design Choices That Help vs. Hurt Mobile Discovery",
          headers: ["Element", "Effective Approach", "Common Mistake"],
          rows: [
            ["Canvas Ratio", "2:3 vertical (e.g., 1000 × 1500 px)", "Landscape 16:9 banners squeezed into narrow columns"],
            ["Headline Length", "5–9 clear, specific words naming the value", "Vague slogans or tiny full paragraphs"],
            ["Type Choice", "High-contrast sans or serif with steady weight", "Thin cursive overlays over busy background photos"],
            ["Destination Match", "Pin title aligns directly with landing page H1", "Dramatic teaser claims missing from the actual article"]
          ]
        }
      },
      {
        id: "building-sustainable-pin-sets",
        heading: "Designing Small Variations Without Visual Burnout",
        body: [
          "Instead of crafting one bespoke design per week from a blank artboard, keep three clean structural templates matching your website palette—for instance, a bold typography editorial card, an annotated UI diagram layout, and a minimal quote-highlight card. Producing two crisp angles per evergreen article lets readers encounter clear, recognizable craft without burying you in busywork."
        ]
      }
    ],
    faqs: [
      {
        question: "What are the most reliable pin dimensions for Pinterest today?",
        answer: "Stick cleanly to a 2:3 vertical ratio such as 1000 × 1500 pixels. It occupies clean column space across desktop and mobile feeds without getting clipped awkwardly by preview grids."
      },
      {
        question: "Why do clean typography-led pins often outperform decorative collages?",
        answer: "Mobile users scan grids quickly in small thumbnails. High-contrast headlines paired with calm margins communicate exactly what an article teaches in under two seconds, whereas cluttered collages blur together."
      },
      {
        question: "Should pin graphics match my blog or website design style?",
        answer: "Yes. Keeping matching typography families and color discipline creates immediate visual continuity when visitors tap through to read your article, reinforcing recognition and trust."
      },
      {
        question: "How many design templates does a small publication actually need?",
        answer: "Three well-crafted master templates—one typographic headline layout, one split diagram layout, and one visual showcase layout—are plenty to create variety while keeping production fast and coherent."
      }
    ]
  },
  {
    slug: "creative-workflows-generative-design",
    title: "Generative Design in Practice: Pairing AI with Art Direction",
    seoTitle: "Generative Design Workflows: Art Direction & Craft",
    subtitle: "Why automated image synthesis makes human art direction, grids, typography, and restraint more decisive—not obsolete—for modern digital publishing.",
    metaDescription: "Learn how designers integrate generative AI safely into creative workflows: moodboarding, texture synthesis, Figma grid control, and avoiding generic visual noise.",
    excerpt: "When generating polished pictures takes seconds, visual craft moves upstream toward art direction, restraint, grid discipline, and cohesive editorial storytelling.",
    category: "Design & Growth",
    categorySlug: "design-growth",
    readTime: "6 min read",
    publishedDate: "September 2026",
    featured: false,
    trending: false,
    coverAlt: "Minimalist workspace with sketchbook, tablet, and architectural design drawings",
    author: {
      name: "Design The Thought",
      role: "Design & Growth Desk",
    },
    relatedSlugs: ["canva-magic-studio-review", "pinterest-visual-systems", "personal-branding-ui-design-systems"],
    sections: [
      {
        id: "art-direction-over-automation",
        heading: "When Raw Synthesis Gets Cheap, Taste Becomes the Filter",
        body: [
          "Early forecasts around generative image models often claimed graphic design tools were about to make creative direction irrelevant. Instead, collapsing the cost of producing flashy pictures flooded feeds with identical plastic lighting, surreal textures, and glossy clutter—turning visual noise into the baseline rather than an advantage.",
          "Across independent magazines and product studios, strong designers treat image synthesis much like a raw texture bank or rough photographic sketchpad rather than a finished deliverable. Knowing what to cut out, how quiet negative space frames text, and how an illustration connects authentically to surrounding words still separates thoughtful editorial work from disposable filler."
        ]
      },
      {
        id: "the-hybrid-workflow",
        heading: "A Four-Stage Hybrid Editorial Workflow",
        body: [
          "Rather than accepting one-shot prompts straight into published articles, a grounded hybrid process keeps human judgment in charge at every handoff:"
        ],
        list: [
          "**1. Reference moodboarding first:** Collect concrete real-world print books, photography lighting notes, and architectural palettes before touching any generator—anchoring direction in deliberate references rather than vague keywords.",
          "**2. Targeted background and material studies:** Generate restrained atmospheric backdrops, subtle paper grains, or isolated abstract surfaces while avoiding uncanny fake faces or garbled baked-in text.",
          "**3. Grid composition and real typography outside generators:** Bring chosen textures into Figma or Canva so real web fonts, sharp vector dividers, accessible contrast ratios, and clean outer margins sit cleanly under exact manual control.",
          "**4. Accessibility and mobile crop checks:** Inspect resized thumbnails, dark/light container edges, alt-text accuracy, and file sizes before shipping."
        ]
      },
      {
        id: "boundaries-and-ethics",
        heading: "Practical Limits, Licensing Caution, and When to Skip Generated Visuals",
        body: [
          "Smart creative workflows also know when **not** to generate imagery. Documentation tutorials, software walkthroughs, and quiet essays frequently read far cleaner with pure typography, crisp structural diagrams, or authentic screenshots rather than ornamental scenes—a principle applied directly across Design The Thought's blue-and-white editorial layouts.",
          "Be mindful too of consistency, legal ownership, and brand honesty: never depict deceptive fake editorial portraits as real photographs, verify commercial terms on platforms you use, and check how styles hold together across multi-page series covered in our [design system guide](/articles/personal-branding-ui-design-systems)."
        ],
        callout: {
          title: "The Restraint Test",
          text: "Before adding any visual beside an essay, ask whether it clarifies a real concept or merely fills empty pixels. Clean whitespace nearly always beats decorative filler."
        }
      }
    ],
    faqs: [
      {
        question: "Can generative image models replace human art direction?",
        answer: "No. Generators synthesize pixels quickly from prompt phrasing, yet lack cultural judgment, brand restraint, typographic hierarchy, and understanding of whether an asset fits a publication's real voice."
      },
      {
        question: "Why should text always be added outside image generators?",
        answer: "Even modern models occasionally distort kerning, misspell technical labels, and bake blurry edges into exported pixels. Placing real typography inside Figma, Canva, or HTML guarantees crisp scaling and accessible screen-reader copy."
      },
      {
        question: "How do creators maintain consistent mood across generated backdrops?",
        answer: "Keep a documented style recipe specifying lighting softness, color temperature, minimal composition, and focal distance, then apply matching color grading curves and aspect ratios inside your layout editor afterward."
      },
      {
        question: "When is it better to avoid generated imagery altogether?",
        answer: "Skip decorative AI visuals whenever factual photography is expected, whenever clean diagrams or pure typography read clearer, or whenever generic scenes distract from technical instructions."
      }
    ]
  },
  {
    slug: "personal-branding-ui-design-systems",
    title: "Design Systems for Digital Growth: Building a Cohesive Personal Brand",
    seoTitle: "Personal Brand Design Systems: Typography, Color & Grids",
    subtitle: "How independent writers and builders borrow modular UI design tokens—locked fonts, restrained color roles, spacing scales, and layout rules—for lasting recognition.",
    metaDescription: "Learn how independent creators build compact design systems: typography pairs, restrained color tokens, spacing scales, layout grids, and consistent publishing.",
    excerpt: "Visual consistency signals care long before someone reads paragraph two. Learn how four compact UI design tokens turn scattered posts into one recognizable publication.",
    category: "Design & Growth",
    categorySlug: "design-growth",
    readTime: "6 min read",
    publishedDate: "November 2026",
    featured: false,
    trending: true,
    coverAlt: "UI design system components, typography scales, and visual design tokens",
    author: {
      name: "Design The Thought",
      role: "Design & Growth Desk",
    },
    relatedSlugs: ["canva-magic-studio-review", "pinterest-visual-systems", "modern-side-hustles-digital-leverage"],
    sections: [
      {
        id: "the-personal-design-system",
        heading: "Why Independent Creators Need Design Tokens Too",
        body: [
          "Large software organizations invest heavily in design systems so dozens of teams ship screens that feel like one unified product. Solo writers, indie developers, and small digital publications face the same trust challenge on a smaller canvas: if your homepage, Medium headers, slide decks, and social pins use a random font and hue every Tuesday, nothing sticks in a reader's memory.",
          "Building a personal design system does not mean drafting an 80-page corporate handbook. It means deciding four repeatable constraints once so every future page, card, and graphic snaps together effortlessly without burning creative energy on basic styling decisions."
        ]
      },
      {
        id: "tokenizing-brand",
        heading: "Four Core Tokens That Hold Everything Together",
        body: [
          "Treat these four compact decisions as shared rules across your website, presentation templates, and visual channels:"
        ],
        list: [
          "**1. Deliberate color roles:** Choose one calm background canvas (such as warm ivory or soft sky off-white), deep readable ink for contrast, subtle hairline borders, and a single muted accent hue reserved strictly for active links and primary buttons.",
          "**2. Paired typography hierarchy:** Pair one crisp geometric display sans or characterful serif for headings with one rock-solid neutral sans-serif optimized for long-form mobile reading—keeping comfortable line height (`1.6–1.75`) above decorative flair.",
          "**3. Predictable spacing scale:** Commit to fixed padding steps (`8px`, `16px`, `24px`, `32px`, `64px`) and balanced container widths (`65ch–72ch` for essays) so articles breathe naturally across phones and wide monitors.",
          "**4. Reusable layout patterns:** Document two or three signature components—a clean article header, an index callout box, and a subtle comparison table—instead of inventing flashy borders on each post."
        ]
      },
      {
        id: "consistency-compounding-trust",
        heading: "Connecting Visual Restraint With Accessibility and Speed",
        body: [
          "Well-tuned design systems help readability and performance as much as visual polish. Limiting font families to two bundled weights cuts page flicker; enforcing [strong text-to-background contrast](/developer-tools/frontend-css/color-contrast-checker) helps tired readers across bright daylight and dark-mode screens; planning [balanced UI color palettes](/developer-tools/frontend-css/color-palette-generator) prevents style drift; and skipping heavy novelty [CSS box shadows](/developer-tools/frontend-css/css-box-shadow-generator) keeps layouts timeless years after passing design trends fade.",
          "Whenever you distribute essays across [Pinterest visual grids](/articles/pinterest-visual-systems) or prepare slide summaries inside [Canva workflows](/articles/canva-magic-studio-review), reusing those exact same four tokens makes readers recognize your publication immediately before checking the domain name."
        ],
        table: {
          caption: "Compact Creator Design System Checklist",
          headers: ["System Layer", "Practical Standard", "Why It Helps Readers"],
          rows: [
            ["Color Contrast", "Deep ink text on calm light/dark surfaces + 1 accent", "Prevents eye strain and clarifies clickable links"],
            ["Reading Measure", "Comfortable ~65–75 characters per line on desktop", "Stops wide-screen lines from breaking eye tracking"],
            ["Type Scale", "Clear step jumps from H1 -> H2 -> H3 -> Body", "Lets visitors scan structure effortlessly"],
            ["Component Discipline", "2–3 recurring card/callout shapes across pages", "Builds quiet familiarity across every section"]
          ]
        }
      },
      {
        id: "evolving-without-rebuilding",
        heading: "Refining System Rules Gradually",
        body: [
          "A good personal system stays flexible enough to tune spacing or swap one muted border color globally without rewriting twenty pages by hand. Start small with clean tokens, ship consistently for six months, and adjust strictly where real reading feedback shows friction."
        ]
      }
    ],
    faqs: [
      {
        question: "What is a personal design system for writers and solo builders?",
        answer: "It is a small set of repeatable visual rules—your color palette, heading and body fonts, spacing steps, and recurring card layouts—applied consistently across your website, slides, and social graphics."
      },
      {
        question: "How many fonts and colors should a minimalist publication use?",
        answer: "Two font families (plus an optional monospace font for labels or code) and three to four well-balanced neutrals paired with one muted accent color keep publications clear, readable, and fast to load."
      },
      {
        question: "Why do design tokens matter if you are a team of one?",
        answer: "They eliminate repetitive decision fatigue every time you publish an article or graphic while creating steady visual credibility so returning visitors recognize your work right away."
      },
      {
        question: "How do you balance dark mode and light mode cleanly?",
        answer: "Define paired surface, border, and high-contrast ink tokens for both modes so neither pure glaring white nor muddy low-contrast gray hurts reading comfort."
      }
    ]
  }
];

export function getArticleBySlug(slug: string): EditorialArticle | undefined {
  return editorialArticles.find((a) => a.slug === slug);
}

export function getArticlesByCategory(categorySlug: string): EditorialArticle[] {
  return editorialArticles.filter((a) => a.categorySlug === categorySlug);
}

export function getFeaturedArticles(): EditorialArticle[] {
  return editorialArticles.filter((a) => a.featured);
}

export function getTrendingArticles(limit = 4): EditorialArticle[] {
  return editorialArticles.filter((a) => a.trending).slice(0, limit);
}

export function getRecentArticles(limit = 6): EditorialArticle[] {
  return editorialArticles.slice(0, limit);
}

export type TechArticleSubcategoryId = "ai-tech" | "startups-biz" | "design-growth";

export interface TechArticleSubcategory {
  id: TechArticleSubcategoryId;
  label: "AI & Tech" | "Startups & Biz" | "Design & Growth";
  eyebrow: string;
  description: string;
  topics: string[];
}

export const TECH_ARTICLE_SUBCATEGORIES: TechArticleSubcategory[] = [
  {
    id: "ai-tech",
    label: "AI & Tech",
    eyebrow: "Question-Based Technology Desk",
    description:
      "Clear, curiosity-driven articles exploring How, Why, When, Which, Can, and What If across Artificial Intelligence, Generative AI, LLMs, ChatGPT, AI Agents, Machine Learning, Automation, Cybersecurity, and Emerging Tech.",
    topics: [
      "Artificial Intelligence",
      "Generative AI & LLMs",
      "ChatGPT & AI Agents",
      "Machine Learning & Automation",
      "Cybersecurity & Emerging Tech",
    ],
  },
  {
    id: "startups-biz",
    label: "Startups & Biz",
    eyebrow: "Strategy & Research Desk",
    description:
      "Research-backed perspectives on Startups, Entrepreneurship, Funding, Venture Capital, Business Models, Market Research, Product-Market Fit, SaaS, Marketing, Customer Acquisition, and Growth.",
    topics: [
      "Startups & Entrepreneurship",
      "Funding & Venture Capital",
      "Product-Market Fit & SaaS",
      "Business Models & Strategy",
      "Marketing & Customer Acquisition",
    ],
  },
  {
    id: "design-growth",
    label: "Design & Growth",
    eyebrow: "Craft & Digital Growth Desk",
    description:
      "Practical guides on UI/UX Design, Web Design, Graphic Design, Branding, Typography, Canva, Content Creation, SEO, Digital Marketing, Pinterest, Personal Branding, and Digital Products.",
    topics: [
      "UI/UX, Web & Graphic Design",
      "Branding & Typography",
      "Canva & Content Creation",
      "SEO, Pinterest & Digital Marketing",
      "Personal Branding & Digital Products",
    ],
  },
];

export function getTechSubcategory(article: EditorialArticle): TechArticleSubcategory {
  return (
    TECH_ARTICLE_SUBCATEGORIES.find((c) => c.id === article.categorySlug) ||
    TECH_ARTICLE_SUBCATEGORIES[0]
  );
}

export function getArticlesByTechSubcategory(id: TechArticleSubcategoryId): EditorialArticle[] {
  return editorialArticles.filter((a) => a.categorySlug === id);
}
