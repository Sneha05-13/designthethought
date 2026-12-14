export const MEDIUM_PROFILE_URL = "https://medium.com/@learnwithme24";

export type WebsiteSectionId = "ai-hub" | "tech-ai" | "my-journey";

export interface MediumArticle {
  id: string;
  title: string;
  subtitle: string;
  link: string;
  coverImage: string | null;
  fallbackImage: string;
  publishedDate: string;
  isoDate: string;
  timestamp: number;
  author: string;
  tags: string[];
  sections: WebsiteSectionId[];
}

export interface MediumFeedResult {
  posts: MediumArticle[];
  fetchedAt: string;
  error: string | null;
  stale: boolean;
}
