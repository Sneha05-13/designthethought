import { NextRequest, NextResponse } from "next/server";
import {
  fetchMediumArticles,
  filterMediumArticlesBySection,
  MEDIUM_PROFILE_URL,
  type WebsiteSectionId,
} from "@/lib/mediumRss";

export const revalidate = 900;

const VALID_SECTIONS = new Set(["all", "ai-hub", "tech-ai", "my-journey"]);

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const rawSection = searchParams.get("section") || "all";
  const forceRefresh = searchParams.get("refresh") === "1";

  const section = VALID_SECTIONS.has(rawSection)
    ? (rawSection as WebsiteSectionId | "all")
    : "all";

  const feed = await fetchMediumArticles({ forceRefresh });
  const posts = filterMediumArticlesBySection(feed.posts, section);

  const status = feed.error && posts.length === 0 ? 502 : 200;

  return NextResponse.json(
    {
      ok: !feed.error || posts.length > 0,
      section,
      count: posts.length,
      posts,
      fetchedAt: feed.fetchedAt,
      stale: feed.stale,
      error: feed.error,
      profileUrl: MEDIUM_PROFILE_URL,
    },
    {
      status,
      headers: {
        "Cache-Control": "public, s-maxage=900, stale-while-revalidate=3600",
      },
    }
  );
}
