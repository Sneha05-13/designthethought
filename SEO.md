# SEO Architecture & Maintenance Guide — Design The Thought

Production domain: `https://designthethought.com`

## 1. Search Positioning & Intent Division

- **AI Hub (`/ai-hub`, `/ai-hub/tools`, `/ai-hub/basics`, `/ai-hub/guides`, `/ai-hub/experiences`)**: Targets discovery and practical usage intent — comparing AI tools (ChatGPT, Claude, Gemini, Perplexity, Cursor, Canva, Gamma), plain-English primers (AI, Generative AI, LLMs, Prompt Engineering, RAG, AI Agents, AI Automation, AI Vision), and tested workflows.
- **Tech Articles (`/tech-articles`, `/articles/[slug]`)**: Unifies all 40 editorial articles under three distinct internal category desks without university/syllabus framing:
  - **AI & Tech** (20 articles): Question-based essays (How, Why, When, Which, Can, What If) on AI, GenAI, LLMs, AI Agents, Automation, Cybersecurity, and Emerging Technologies.
  - **Startups & Biz** (16 articles): Research-backed articles on Startups, Funding, Venture Capital, Business Models, Product-Market Fit, SaaS, Marketing, Customer Acquisition, and Growth.
  - **Design & Growth** (4 articles): Practical guides on UI/UX, Web & Graphic Design, Branding, Typography, Canva, Content Creation, SEO, Pinterest, Personal Branding, and Digital Products.
- **My Journey (`/my-journey`, `/my-journey/[slug]`)**: Documents authentic experiments, software build logs, and lessons learned without fabricated dates or claims.
- **International Audience**: Written in natural global English (`lang="en"`, schema `inLanguage: "en"`) for India and international readers without duplicate country folders or unnecessary `hreflang` tags.

## 2. Implemented Technical & On-Page SEO

- **Shared SEO Metadata Helper (`src/lib/seo.ts`)**:
  - `toIsoDate(...)` normalizes human dates (e.g., `"September 2026"`, `"Aug 14, 2026"`) into ISO-8601 `YYYY-MM-DD` dates for Schema.org and Open Graph `publishedTime` / `modifiedTime`.
  - `buildPageMetadata(...)` provides unique titles, meta descriptions, self-referencing canonicals, Open Graph tags (with `1200x630` `/opengraph-image` fallback), and `summary_large_image` Twitter/X metadata across routes.
- **Topic Clusters & Internal Linking (`src/data/topicClusters.ts`, `src/components/seo/TopicClusterLinks.tsx`)**:
  - Connects Pillar guides in AI Hub with deep essays in `/articles/[slug]` and multi-chapter series in `/learn/[category]`.
  - Fixed previously broken `relatedSlugs` / `relatedArticleSlugs` references across `aiTechArticles.ts`, `artificialIntelligence.ts`, `deepLearning.ts`, `machineLearning.ts`, and `techCareers.ts`.
- **Redirects & Duplicate Canonical Prevention (`next.config.ts`, `src/app/category/[slug]/page.tsx`, `src/app/my-journey/[slug]/page.tsx`)**:
  - All previous top-level article category routes (`/ai-tech`, `/startups-biz`, `/design-growth`, `/tech-ai`, `/design`, `/learn-grow`, `/career`, `/education`, `/category/*`) permanently redirect (HTTP 308) to the unified `/tech-articles` archive (and its topic filters), while preserving every individual `/articles/[slug]` canonical URL at HTTP 200.
  - Shared experience logs rendered under `/my-journey/[slug]` explicitly point `rel="canonical"` to their original `/ai-hub/experiences/[slug]` URLs and are excluded as duplicate child URLs in `sitemap.xml` (while keeping `/my-journey` indexed).
  - Preserved all existing `/articles/[slug]`, `/ai-hub/*`, `/learn/*`, GA4 (`G-3C580VTTW3`), and Vercel Analytics scripts.

## 3. Important Routes & Discovery Files

- **XML Sitemap**: `https://designthethought.com/sitemap.xml` (`src/app/sitemap.ts`) — dynamically covers `/` (Home), `/ai-hub/*`, `/tech-articles`, `/my-journey`, `/learn/*` (18 subjects + chapters), `/articles/*` (all 40 migrated essays), `/about`, `/contact`, `/privacy`, `/terms`, `/disclosure`.
- **Robots.txt**: `https://designthethought.com/robots.txt` (`src/app/robots.ts`) — allows crawling `/` and points crawlers to `/sitemap.xml`.
- **Dynamic Open Graph Image**: `https://designthethought.com/opengraph-image` (`src/app/opengraph-image.tsx`).

## 4. Structured Data (`src/components/seo/JsonLd.tsx`)

- **`WebSite` & `Organization`** (Global in `src/app/layout.tsx`): Declares `https://designthethought.com`, publisher identity, `inLanguage: "en"`, contact email (`editor@designthethought.com`), and `512x512` logo.
- **`BreadcrumbList`**: Present across Home, AI Hub (directories, tools, basics, guides, experiences), Tech Articles, Learn (subjects & chapters), Articles, My Journey, Category archives, and legal/editorial pages.
- **`Article`**: Present on `/articles/[slug]`, `/ai-hub/tools/[slug]`, `/ai-hub/basics/[slug]`, `/ai-hub/guides/[slug]`, `/ai-hub/experiences/[slug]`, `/my-journey/[slug]`, and `/learn/[category]/[slug]`, using ISO-8601 dates and accurate `"Organization"` author attribution for desk-written content (reserving `"Person"` strictly for named individuals).
- No fabricated ratings, reviews, or forced FAQ schema.

## 5. Remaining SEO Maintenance & Search Console Checklist

- **After Deployment**: Verify `https://designthethought.com/sitemap.xml` returns HTTP 200 in Google Search Console and inspect a sample URL from `/ai-hub`, `/tech-articles`, `/my-journey`, and `/articles/[slug]`.
- **Legacy URL Pruning**: Monitor Search Console `404` reports if old `/store` or `/explore` URLs were previously crawled; optionally add `301`/`308` redirects in `next.config.ts` only if Search Console shows meaningful external referral traffic to removed paths.
- **Core Web Vitals & Monitoring**: Track LCP, INP, CLS, and Impressions/CTR trends in Search Console for AI Fundamentals, AI Tools, and Systems queries.
- **Content Cadence**: Update `dateModified` / `publishedDate` only when articles are meaningfully refreshed.
