import { notFound, permanentRedirect } from "next/navigation";
import type { Metadata } from "next";
import { siteConfig } from "@/lib/siteConfig";

export async function generateStaticParams() {
  return [
    { slug: "ai-tech" },
    { slug: "startups-biz" },
    { slug: "design-growth" },
    { slug: "tech-ai" },
    { slug: "design" },
    { slug: "learn-grow" },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: `Tech Articles — ${slug} | ${siteConfig.name}`,
    description: siteConfig.description,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (slug === "ai-tech" || slug === "tech-ai") {
    permanentRedirect("/tech-articles?category=ai-tech");
  }
  if (slug === "startups-biz" || slug === "biz" || slug === "learn-grow" || slug === "career") {
    permanentRedirect("/tech-articles?category=startups-biz");
  }
  if (slug === "design-growth" || slug === "design" || slug === "education") {
    permanentRedirect("/tech-articles?category=design-growth");
  }

  notFound();
}
