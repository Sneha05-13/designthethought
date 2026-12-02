import type { Metadata } from "next";
import { siteConfig } from "./siteConfig";

const MONTH_MAP: Record<string, string> = {
  january: "01",
  jan: "01",
  february: "02",
  feb: "02",
  march: "03",
  mar: "03",
  april: "04",
  apr: "04",
  may: "05",
  june: "06",
  jun: "06",
  july: "07",
  jul: "07",
  august: "08",
  aug: "08",
  september: "09",
  sep: "09",
  sept: "09",
  october: "10",
  oct: "10",
  november: "11",
  nov: "11",
  december: "12",
  dec: "12",
};

/**
 * Convert human publication date strings (e.g. "September 2026", "Aug 14, 2026")
 * into ISO-8601 YYYY-MM-DD strings required by Open Graph & Schema.org.
 */
export function toIsoDate(input?: string, fallback = "2026-11-01"): string {
  if (!input) return fallback;
  const trimmed = input.trim();

  if (/^\d{4}-\d{2}-\d{2}/.test(trimmed)) {
    return trimmed.slice(0, 10);
  }

  // Match "Month YYYY" (e.g. "September 2026")
  const monthYear = trimmed.match(/^([A-Za-z]+)\s+(\d{4})$/);
  if (monthYear) {
    const month = MONTH_MAP[monthYear[1].toLowerCase()];
    if (month) return `${monthYear[2]}-${month}-01`;
  }

  // Match "Month DD, YYYY" (e.g. "Aug 14, 2026")
  const parsed = new Date(trimmed);
  if (!Number.isNaN(parsed.getTime())) {
    const year = parsed.getUTCFullYear();
    const month = String(parsed.getUTCMonth() + 1).padStart(2, "0");
    const day = String(parsed.getUTCDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  return fallback;
}

interface BuildPageMetadataOptions {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  absoluteTitle?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  imageUrl?: string;
  imageAlt?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  type = "website",
  absoluteTitle = false,
  publishedTime,
  modifiedTime,
  authors,
  imageUrl,
  imageAlt,
}: BuildPageMetadataOptions): Metadata {
  const canonicalUrl = siteConfig.getCanonicalUrl(path);
  const ogImage = imageUrl || `${siteConfig.url}/opengraph-image`;
  const ogTitle = absoluteTitle ? title : `${title} | ${siteConfig.name}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: ogTitle,
      description,
      url: canonicalUrl,
      siteName: siteConfig.name,
      locale: "en_US",
      type,
      ...(type === "article" && publishedTime
        ? {
            publishedTime: toIsoDate(publishedTime),
            modifiedTime: toIsoDate(modifiedTime || publishedTime),
            ...(authors && authors.length > 0 ? { authors } : {}),
          }
        : {}),
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: imageAlt || ogTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      creator: siteConfig.twitterHandle,
      images: [ogImage],
    },
  };
}
