import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DeveloperToolPageView, {
  buildDeveloperToolMetadata,
} from "@/components/developer-tools/DeveloperToolPageView";
import {
  developerTools,
  getDeveloperToolBySlug,
} from "@/data/developerTools";

const NEW_CATEGORIES = new Set(["frontend-css", "database-sql", "git-devops", "generators"]);

export const dynamicParams = false;

export async function generateStaticParams() {
  return developerTools
    .filter((t) => NEW_CATEGORIES.has(t.categoryId))
    .map((t) => ({
      category: t.categoryId,
      slug: t.slug,
    }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  const { category, slug } = await params;
  const tool = getDeveloperToolBySlug(slug);
  if (!tool || tool.categoryId !== category || !NEW_CATEGORIES.has(category)) {
    return {};
  }
  return buildDeveloperToolMetadata(tool.slug);
}

export default async function CategoryToolDetailPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const tool = getDeveloperToolBySlug(slug);
  if (!tool || tool.categoryId !== category || !NEW_CATEGORIES.has(category)) {
    notFound();
  }

  return <DeveloperToolPageView slug={tool.slug} />;
}
