import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/siteConfig";
import { editorialArticles } from "@/data/editorialArticles";
import { aiTools } from "@/data/aiTools";
import { aiBasics } from "@/data/aiBasics";
import { guides } from "@/data/guides";
import { aiExperiences } from "@/data/aiExperiences";
import { allSubjects } from "@/data/learn";
import { journeyEntries } from "@/data/myJourneyData";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;
  const buildDate = new Date("2026-12-02");

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: buildDate, changeFrequency: "daily", priority: 1.0 },
    { url: `${baseUrl}/ai-hub`, lastModified: buildDate, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/ai-hub/tools`, lastModified: buildDate, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/ai-hub/basics`, lastModified: buildDate, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/ai-hub/guides`, lastModified: buildDate, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/ai-hub/experiences`, lastModified: buildDate, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/tech-articles`, lastModified: buildDate, changeFrequency: "daily", priority: 0.95 },
    { url: `${baseUrl}/my-journey`, lastModified: buildDate, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/learn`, lastModified: buildDate, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/about`, lastModified: buildDate, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/contact`, lastModified: buildDate, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/privacy`, lastModified: buildDate, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: buildDate, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/disclosure`, lastModified: buildDate, changeFrequency: "yearly", priority: 0.3 },
  ];

  const journeyRoutes: MetadataRoute.Sitemap = journeyEntries.map((entry) => ({
    url: `${baseUrl}/my-journey/${entry.slug}`,
    lastModified: buildDate,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const learnSubjectRoutes: MetadataRoute.Sitemap = allSubjects.map((s) => ({
    url: `${baseUrl}/learn/${s.slug}`,
    lastModified: buildDate,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const learnChapterRoutes: MetadataRoute.Sitemap = [];
  allSubjects.forEach((s) => {
    s.chapters.forEach((c) => {
      learnChapterRoutes.push({
        url: `${baseUrl}/learn/${s.slug}/${c.slug}`,
        lastModified: buildDate,
        changeFrequency: "weekly",
        priority: 0.8,
      });
    });
  });

  const articleRoutes: MetadataRoute.Sitemap = editorialArticles.map((article) => {
    let parsedDate = buildDate;
    try {
      const candidate = new Date(article.publishedDate);
      if (!isNaN(candidate.getTime())) parsedDate = candidate;
    } catch {
      parsedDate = buildDate;
    }
    return {
      url: `${baseUrl}/articles/${article.slug}`,
      lastModified: parsedDate,
      changeFrequency: "monthly",
      priority: 0.8,
    };
  });

  const aiToolsRoutes: MetadataRoute.Sitemap = aiTools.map((tool) => ({
    url: `${baseUrl}/ai-hub/tools/${tool.slug}`,
    lastModified: buildDate,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const aiBasicsRoutes: MetadataRoute.Sitemap = aiBasics.map((basic) => ({
    url: `${baseUrl}/ai-hub/basics/${basic.slug}`,
    lastModified: buildDate,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const aiGuidesRoutes: MetadataRoute.Sitemap = guides.map((guide) => ({
    url: `${baseUrl}/ai-hub/guides/${guide.slug}`,
    lastModified: buildDate,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const aiExperienceRoutes: MetadataRoute.Sitemap = aiExperiences.map((exp) => ({
    url: `${baseUrl}/ai-hub/experiences/${exp.slug}`,
    lastModified: buildDate,
    changeFrequency: "monthly",
    priority: 0.65,
  }));

  return [
    ...staticRoutes,
    ...journeyRoutes,
    ...learnSubjectRoutes,
    ...learnChapterRoutes,
    ...articleRoutes,
    ...aiToolsRoutes,
    ...aiBasicsRoutes,
    ...aiGuidesRoutes,
    ...aiExperienceRoutes,
  ];
}
