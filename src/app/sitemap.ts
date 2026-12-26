import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/siteConfig";
import { toIsoDate } from "@/lib/seo";
import { editorialArticles } from "@/data/editorialArticles";
import { aiTools } from "@/data/aiTools";
import { aiBasics } from "@/data/aiBasics";
import { guides } from "@/data/guides";
import { aiExperiences } from "@/data/aiExperiences";
import { allSubjects } from "@/data/learn";
import { learnGuides } from "@/data/learnData";
import {
  developerToolCategories,
  developerTools,
  getToolHref,
} from "@/data/developerTools";
import { serviceCategories } from "@/data/servicesData";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;
  const buildDate = new Date("2026-12-16");

  const entries: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: buildDate, changeFrequency: "daily", priority: 1.0 },
    { url: `${baseUrl}/ai-hub`, lastModified: buildDate, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/ai-hub/tools`, lastModified: buildDate, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/ai-hub/basics`, lastModified: buildDate, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/ai-hub/guides`, lastModified: buildDate, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/ai-hub/experiences`, lastModified: buildDate, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/tech-articles`, lastModified: buildDate, changeFrequency: "daily", priority: 0.95 },
    { url: `${baseUrl}/category/ai-tech`, lastModified: buildDate, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/category/startups-biz`, lastModified: buildDate, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/category/design-growth`, lastModified: buildDate, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/my-journey`, lastModified: buildDate, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/learn`, lastModified: buildDate, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/developer-tools`, lastModified: buildDate, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/services`, lastModified: buildDate, changeFrequency: "weekly", priority: 0.9 },
    ...serviceCategories.map((service) => ({
      url: `${baseUrl}${service.href}`,
      lastModified: buildDate,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
    { url: `${baseUrl}/about`, lastModified: buildDate, changeFrequency: "monthly", priority: 0.65 },
    { url: `${baseUrl}/contact`, lastModified: buildDate, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/privacy`, lastModified: buildDate, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: buildDate, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/disclosure`, lastModified: buildDate, changeFrequency: "yearly", priority: 0.3 },
  ];

  // Editorial Articles (self-canonical; /my-journey/[slug] points canonically to /ai-hub/experiences/[slug])
  editorialArticles.forEach((article) => {
    entries.push({
      url: `${baseUrl}/articles/${article.slug}`,
      lastModified: new Date(toIsoDate(article.publishedDate, "2026-11-01")),
      changeFrequency: "monthly",
      priority: 0.85,
    });
  });

  // Learn Subjects & Chapters
  allSubjects.forEach((s) => {
    entries.push({
      url: `${baseUrl}/learn/${s.slug}`,
      lastModified: buildDate,
      changeFrequency: "weekly",
      priority: 0.85,
    });
    s.chapters.forEach((c) => {
      entries.push({
        url: `${baseUrl}/learn/${s.slug}/${c.slug}`,
        lastModified: buildDate,
        changeFrequency: "weekly",
        priority: 0.8,
      });
    });
  });

  // Legacy Learn Guides (where distinct from chapter slugs)
  learnGuides.forEach((g) => {
    entries.push({
      url: `${baseUrl}/learn/${g.categorySlug}/${g.slug}`,
      lastModified: new Date(toIsoDate(g.publishedDate, "2026-10-01")),
      changeFrequency: "monthly",
      priority: 0.75,
    });
  });

  // AI Hub Detail Pages
  aiTools.forEach((tool) => {
    entries.push({
      url: `${baseUrl}/ai-hub/tools/${tool.slug}`,
      lastModified: buildDate,
      changeFrequency: "monthly",
      priority: 0.75,
    });
  });

  aiBasics.forEach((basic) => {
    entries.push({
      url: `${baseUrl}/ai-hub/basics/${basic.slug}`,
      lastModified: buildDate,
      changeFrequency: "monthly",
      priority: 0.75,
    });
  });

  guides.forEach((guide) => {
    entries.push({
      url: `${baseUrl}/ai-hub/guides/${guide.slug}`,
      lastModified: buildDate,
      changeFrequency: "monthly",
      priority: 0.75,
    });
  });

  aiExperiences.forEach((exp) => {
    entries.push({
      url: `${baseUrl}/ai-hub/experiences/${exp.slug}`,
      lastModified: new Date(toIsoDate(exp.date, "2026-12-02")),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  });

  // Developer Toolkit Category & Tool Pages
  developerToolCategories
    .filter((cat) => cat.id !== "json-data")
    .forEach((cat) => {
      entries.push({
        url: `${baseUrl}${cat.href}`,
        lastModified: buildDate,
        changeFrequency: "weekly",
        priority: 0.85,
      });
    });

  developerTools.forEach((tool) => {
    entries.push({
      url: `${baseUrl}${getToolHref(tool)}`,
      lastModified: buildDate,
      changeFrequency: "monthly",
      priority: 0.85,
    });
  });

  // Strict canonical deduplication (never emit duplicate URLs or external links)
  const deduped = new Map<string, MetadataRoute.Sitemap[number]>();
  entries.forEach((item) => {
    if (item.url.startsWith(baseUrl) && !deduped.has(item.url)) {
      deduped.set(item.url, item);
    }
  });

  return Array.from(deduped.values());
}
