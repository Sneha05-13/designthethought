import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import ToolShell from "@/components/developer-tools/ToolShell";
import JsonTransformClient from "@/components/developer-tools/JsonTransformClient";
import JsonViewerClient from "@/components/developer-tools/JsonViewerClient";
import CsvConverterClient from "@/components/developer-tools/CsvConverterClient";
import MockJsonGeneratorClient from "@/components/developer-tools/MockJsonGeneratorClient";
import {
  DeveloperToolDefinition,
  getDeveloperToolBySlug,
} from "@/data/developerTools";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";

export function buildDeveloperToolMetadata(
  slug: DeveloperToolDefinition["slug"]
): Metadata {
  const tool = getDeveloperToolBySlug(slug);
  if (!tool) return {};

  return buildPageMetadata({
    title: tool.seoTitle,
    description: tool.metaDescription,
    path: `/developer-tools/${tool.slug}`,
    type: "website",
  });
}

export default function DeveloperToolPageView({
  slug,
}: {
  slug: DeveloperToolDefinition["slug"];
}) {
  const tool = getDeveloperToolBySlug(slug);
  if (!tool) {
    notFound();
  }

  const canonicalUrl = siteConfig.getCanonicalUrl(`/developer-tools/${tool.slug}`);

  const breadcrumbsSchema = buildBreadcrumbSchema(
    [
      { name: "Home", url: "/" },
      { name: "Developer Toolkit", url: "/developer-tools" },
      { name: tool.name, url: `/developer-tools/${tool.slug}` },
    ],
    siteConfig.url
  );

  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.name,
    description: tool.metaDescription,
    url: canonicalUrl,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
  };

  return (
    <>
      <JsonLd data={[breadcrumbsSchema, webAppSchema]} />
      <ToolShell tool={tool}>
        {slug === "json-formatter" && (
          <JsonTransformClient
            mode="formatter"
            exampleInput={tool.exampleInput}
            placeholder={tool.placeholder}
          />
        )}
        {slug === "json-validator" && (
          <JsonTransformClient
            mode="validator"
            exampleInput={tool.exampleInput}
            placeholder={tool.placeholder}
          />
        )}
        {slug === "json-minifier" && (
          <JsonTransformClient
            mode="minifier"
            exampleInput={tool.exampleInput}
            placeholder={tool.placeholder}
          />
        )}
        {slug === "json-viewer" && (
          <JsonViewerClient
            exampleInput={tool.exampleInput}
            placeholder={tool.placeholder}
          />
        )}
        {slug === "json-to-csv" && (
          <CsvConverterClient
            mode="json-to-csv"
            exampleInput={tool.exampleInput}
            placeholder={tool.placeholder}
          />
        )}
        {slug === "csv-to-json" && (
          <CsvConverterClient
            mode="csv-to-json"
            exampleInput={tool.exampleInput}
            placeholder={tool.placeholder}
          />
        )}
        {slug === "mock-json-generator" && (
          <MockJsonGeneratorClient
            exampleInput={tool.exampleInput}
            placeholder={tool.placeholder}
          />
        )}
      </ToolShell>
    </>
  );
}
