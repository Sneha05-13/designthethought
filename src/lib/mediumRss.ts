import {
  MEDIUM_PROFILE_URL,
  type MediumArticle,
  type MediumFeedResult,
  type WebsiteSectionId,
} from "@/lib/mediumTypes";

export { MEDIUM_PROFILE_URL, type MediumArticle, type MediumFeedResult, type WebsiteSectionId };

export const MEDIUM_FEED_URL =
  process.env.MEDIUM_RSS_URL || "https://medium.com/feed/@learnwithme24";

const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes
const FETCH_TIMEOUT_MS = 12000;

let memoryCache: {
  posts: MediumArticle[];
  fetchedAt: number;
} | null = null;

/**
 * Maintainable section classification rules.
 * Supports both Medium category tags and contextual title/subtitle matching.
 * Articles may belong to multiple sections cleanly without false positives.
 */
const SECTION_RULES: Record<
  WebsiteSectionId,
  { exactTags: string[]; keywordPhrases: string[] }
> = {
  "ai-hub": {
    exactTags: [
      "ai",
      "artificial-intelligence",
      "generative-ai",
      "llm",
      "llms",
      "large-language-models",
      "chatgpt",
      "chatbots",
      "chatbot",
      "ai-agents",
      "ai-tools",
      "machine-learning",
      "deep-learning",
      "prompt-engineering",
      "rag",
    ],
    keywordPhrases: [
      "artificial intelligence",
      "generative ai",
      "large language model",
      "chatgpt",
      "ai chatbot",
      "ai chatbots",
      "ai agent",
      "ai tools",
      "machine learning",
      "prompt engineering",
      "age of ai",
    ],
  },
  "tech-ai": {
    exactTags: [
      "technology",
      "tech",
      "programming",
      "coding",
      "web-development",
      "website",
      "development",
      "software-development",
      "front-end-development",
      "frontend",
      "backend",
      "full-stack-development",
      "javascript",
      "typescript",
      "react",
      "nextjs",
      "apis",
      "api",
      "internet",
      "mobile-app-development",
      "github",
      "git",
      "github-actions",
      "c-programming",
      "artificial-intelligence",
      "machine-learning",
      "ai",
    ],
    keywordPhrases: [
      "web development",
      "software development",
      "app development",
      "programming",
      "javascript",
      "frontend",
      "front-end",
      "backend",
      "full-stack",
      "deploying",
      "vercel",
      "version control",
      "git push",
      "browser",
      "artificial intelligence",
      "machine learning",
      "c programming",
    ],
  },
  "my-journey": {
    exactTags: [
      "learning-to-code",
      "self-improvement",
      "my-journey",
      "coding-journey",
      "beginner",
      "experiences",
      "lessons-learned",
    ],
    keywordPhrases: [
      "my first",
      "my curiosity",
      "my experience",
      "for the first time",
      "how i ",
      "i thought i",
      "until i discovered",
      "from my first",
      "from localhost to live",
      "panic to production",
      "learning c programming",
      "learning javascript",
      "learning web development",
      "learning html",
      "learning css",
      "confusion, challenges",
      "small wins",
    ],
  },
};

function decodeHtmlEntities(input: string): string {
  if (!input) return "";
  const namedMap: Record<string, string> = {
    "&amp;": "&",
    "&lt;": "<",
    "&gt;": ">",
    "&quot;": '"',
    "&#39;": "'",
    "&apos;": "'",
    "&nbsp;": " ",
    "&rsquo;": "’",
    "&lsquo;": "‘",
    "&rdquo;": "”",
    "&ldquo;": "“",
    "&mdash;": "—",
    "&ndash;": "–",
    "&hellip;": "…",
    "&raquo;": "»",
  };

  let out = input.replace(
    /&(?:amp|lt|gt|quot|#39|apos|nbsp|rsquo|lsquo|rdquo|ldquo|mdash|ndash|hellip|raquo);/gi,
    (m) => namedMap[m.toLowerCase()] ?? m
  );

  out = out.replace(/&#(\d+);/g, (_, dec) => {
    const code = Number.parseInt(dec, 10);
    return Number.isFinite(code) ? String.fromCodePoint(code) : "";
  });

  out = out.replace(/&#x([0-9a-f]+);/gi, (_, hex) => {
    const code = Number.parseInt(hex, 16);
    return Number.isFinite(code) ? String.fromCodePoint(code) : "";
  });

  return out;
}

function stripTags(html: string): string {
  return decodeHtmlEntities(html.replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

function unwrapCdata(raw: string): string {
  return raw
    .trim()
    .replace(/^<!\[CDATA\[([\s\S]*?)\]\]>$/, "$1")
    .trim();
}

function extractTagValue(block: string, tagName: string): string {
  const escaped = tagName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = block.match(new RegExp(`<${escaped}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${escaped}>`, "i"));
  return match ? unwrapCdata(match[1]) : "";
}

function extractCoverImage(descriptionHtml: string, contentHtml: string): string | null {
  const combined = `${descriptionHtml}\n${contentHtml}`;
  const imgRegex = /<img[^>]+src=["']([^"']+)["'][^>]*>/gi;
  let match: RegExpExecArray | null;

  while ((match = imgRegex.exec(combined)) !== null) {
    const fullTag = match[0];
    const src = decodeHtmlEntities(match[1]).trim();
    if (!src) continue;
    // Skip Medium tracking beacons or 1x1 pixels
    if (
      src.includes("/_/stat") ||
      src.includes("event=post.clientViewed") ||
      /\bwidth=["']?1["']?/i.test(fullTag) ||
      /\bheight=["']?1["']?/i.test(fullTag)
    ) {
      continue;
    }
    if (src.startsWith("https://") || src.startsWith("http://")) {
      return src;
    }
  }
  return null;
}

function extractSubtitle(descriptionHtml: string, contentHtml: string): string {
  // 1. Prefer Medium RSS explicit snippet paragraph if available
  const snippetMatch = descriptionHtml.match(
    /<p[^>]*class=["'][^"']*medium-feed-snippet[^"']*["'][^>]*>([\s\S]*?)<\/p>/i
  );
  if (snippetMatch) {
    const clean = stripTags(snippetMatch[1]);
    if (clean) return truncateText(clean, 165);
  }

  // 2. Otherwise inspect opening <p> or subtitle block from content:encoded / description
  const sourceHtml = contentHtml || descriptionHtml;
  const pMatches = [...sourceHtml.matchAll(/<(?:p|h4)[^>]*>([\s\S]*?)<\/(?:p|h4)>/gi)];
  for (const pm of pMatches) {
    const cleaned = stripTags(pm[1]);
    if (
      !cleaned ||
      cleaned.length < 20 ||
      cleaned.toLowerCase().includes("continue reading on medium")
    ) {
      continue;
    }
    return truncateText(cleaned, 165);
  }

  const fallbackText = stripTags(sourceHtml)
    .replace(/Continue reading on Medium\s*»?/gi, "")
    .trim();
  return fallbackText ? truncateText(fallbackText, 165) : "";
}

function truncateText(text: string, maxLen: number): string {
  if (text.length <= maxLen) return text;
  const slice = text.slice(0, maxLen);
  const lastSpace = slice.lastIndexOf(" ");
  return (lastSpace > 40 ? slice.slice(0, lastSpace) : slice).trimEnd() + "…";
}

function cleanMediumUrl(rawLink: string): string {
  if (!rawLink) return MEDIUM_PROFILE_URL;
  return rawLink.replace(/\?source=rss-[^&#]+/i, "").trim();
}

function formatDateDisplay(rawDate: string): {
  isoDate: string;
  publishedDate: string;
  timestamp: number;
} {
  const parsed = rawDate ? new Date(rawDate) : new Date();
  const valid = !Number.isNaN(parsed.getTime()) ? parsed : new Date();
  return {
    isoDate: valid.toISOString(),
    timestamp: valid.getTime(),
    publishedDate: valid.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    }),
  };
}

export function classifyMediumArticle(
  tags: string[],
  title: string,
  subtitle: string
): WebsiteSectionId[] {
  const normalizedTags = tags.map((t) => t.toLowerCase().trim());
  const haystack = `${title} ${subtitle}`.toLowerCase();
  const matched = new Set<WebsiteSectionId>();

  (Object.keys(SECTION_RULES) as WebsiteSectionId[]).forEach((sectionId) => {
    const rules = SECTION_RULES[sectionId];
    const hasExactTag = normalizedTags.some((tag) => rules.exactTags.includes(tag));
    const hasKeyword = rules.keywordPhrases.some((kw) => haystack.includes(kw));
    if (hasExactTag || hasKeyword) {
      matched.add(sectionId);
    }
  });

  // Fallback: ensure general technical essays default into Tech & AI
  if (matched.size === 0) {
    matched.add("tech-ai");
  }

  return Array.from(matched);
}

function getFallbackImageForSections(sections: WebsiteSectionId[]): string {
  if (sections.includes("ai-hub")) return "/images/editorial/ai-editorial.jpg";
  if (sections.includes("my-journey")) return "/images/editorial/journey-journal.jpg";
  return "/images/editorial/web-engineering.jpg";
}

export function parseMediumRssXml(xml: string): MediumArticle[] {
  if (!xml || !xml.includes("<rss") || !xml.includes("<item")) {
    throw new Error("Malformed or empty Medium RSS XML payload.");
  }

  const itemMatches = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)];
  const articles: MediumArticle[] = [];

  for (const match of itemMatches) {
    const block = match[1];
    const rawTitle = extractTagValue(block, "title");
    const title = decodeHtmlEntities(rawTitle);
    const rawLink = extractTagValue(block, "link") || extractTagValue(block, "guid");
    const link = cleanMediumUrl(rawLink);
    if (!title || !link) continue;

    const guid = extractTagValue(block, "guid") || link;
    const rawPubDate =
      extractTagValue(block, "pubDate") || extractTagValue(block, "atom:updated");
    const { isoDate, publishedDate, timestamp } = formatDateDisplay(rawPubDate);

    const creator = decodeHtmlEntities(extractTagValue(block, "dc:creator")) || "Design The Thought";
    const descriptionHtml = extractTagValue(block, "description");
    const contentHtml = extractTagValue(block, "content:encoded");

    const tags = [...block.matchAll(/<category(?:\s[^>]*)?>([\s\S]*?)<\/category>/gi)]
      .map((cm) => decodeHtmlEntities(unwrapCdata(cm[1])))
      .filter(Boolean);

    const coverImage = extractCoverImage(descriptionHtml, contentHtml);
    const subtitle = extractSubtitle(descriptionHtml, contentHtml);
    const sections = classifyMediumArticle(tags, title, subtitle);

    articles.push({
      id: guid,
      title,
      subtitle,
      link,
      coverImage,
      fallbackImage: getFallbackImageForSections(sections),
      publishedDate,
      isoDate,
      timestamp,
      author: creator,
      tags,
      sections,
    });
  }

  return articles.sort((a, b) => b.timestamp - a.timestamp);
}

export async function fetchMediumArticles(options?: {
  forceRefresh?: boolean;
}): Promise<MediumFeedResult> {
  const now = Date.now();
  const forceRefresh = Boolean(options?.forceRefresh);

  if (
    !forceRefresh &&
    memoryCache &&
    now - memoryCache.fetchedAt < CACHE_TTL_MS &&
    memoryCache.posts.length > 0
  ) {
    return {
      posts: memoryCache.posts,
      fetchedAt: new Date(memoryCache.fetchedAt).toISOString(),
      error: null,
      stale: false,
    };
  }

  // Try twice cleanly (short retry recovers from transient Medium CDN edge hiccups)
  let lastError: unknown = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch(MEDIUM_FEED_URL, {
        headers: {
          "User-Agent": "Mozilla/5.0 (compatible; DesignTheThought/1.0)",
          Accept: "application/rss+xml, application/xml, text/xml;q=0.9, */*;q=0.8",
        },
        next: { revalidate: 900 },
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      });

      if (!response.ok) {
        throw new Error(`Medium RSS returned HTTP ${response.status}`);
      }

      const xml = await response.text();
      const posts = parseMediumRssXml(xml);

      memoryCache = {
        posts,
        fetchedAt: now,
      };

      return {
        posts,
        fetchedAt: new Date(now).toISOString(),
        error: null,
        stale: false,
      };
    } catch (err) {
      lastError = err;
    }
  }

  const message = lastError instanceof Error ? lastError.message : "Failed to load Medium RSS feed.";

  // Gracefully serve stale cached articles if a temporary fetch failure occurs
  if (memoryCache && memoryCache.posts.length > 0) {
    return {
      posts: memoryCache.posts,
      fetchedAt: new Date(memoryCache.fetchedAt).toISOString(),
      error: message,
      stale: true,
    };
  }

  return {
    posts: [],
    fetchedAt: new Date(now).toISOString(),
    error: message,
    stale: false,
  };
}

export function filterMediumArticlesBySection(
  posts: MediumArticle[],
  section: WebsiteSectionId | "all"
): MediumArticle[] {
  if (section === "all") return posts;
  return posts.filter((post) => post.sections.includes(section));
}
