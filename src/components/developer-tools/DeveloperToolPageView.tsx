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
  BoxShadowClient,
  ColorContrastClient,
  ColorPaletteClient,
  CssGradientClient,
  FlexboxPlaygroundClient,
  BorderRadiusClient,
} from "@/components/developer-tools/FrontendCssToolsClient";
import {
  SampleSqlDataClient,
  SchemaVisualizerClient,
  SqlFormatterClient,
  SqlInsertGeneratorClient,
  SqlToJsonClient,
  SqlValidatorClient,
} from "@/components/developer-tools/DatabaseSqlToolsClient";
import {
  CronGeneratorClient,
  GitCommandExplorerClient,
  GitignoreGeneratorClient,
  HashGeneratorClient,
  RegexTesterClient,
  UnixTimestampClient,
} from "@/components/developer-tools/GitDevopsToolsClient";
import {
  CssBoilerplateClient,
  EnvFormatterClient,
  HtmlBoilerplateClient,
  JsBoilerplateClient,
  RandomDataGeneratorClient,
  UuidGeneratorClient,
} from "@/components/developer-tools/GeneratorsToolsClient";
import {
  DeveloperToolDefinition,
  DeveloperToolSlug,
  getDeveloperToolBySlug,
  getToolHref,
} from "@/data/developerTools";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";

export function buildDeveloperToolMetadata(slug: DeveloperToolSlug): Metadata {
  const tool = getDeveloperToolBySlug(slug);
  if (!tool) return {};

  return buildPageMetadata({
    title: tool.seoTitle,
    description: tool.metaDescription,
    path: getToolHref(tool),
    type: "website",
  });
}

function renderToolWorkspace(tool: DeveloperToolDefinition): React.ReactNode {
  switch (tool.slug) {
    case "json-formatter":
      return (
        <JsonTransformClient
          mode="formatter"
          exampleInput={tool.exampleInput}
          placeholder={tool.placeholder}
        />
      );
    case "json-validator":
      return (
        <JsonTransformClient
          mode="validator"
          exampleInput={tool.exampleInput}
          placeholder={tool.placeholder}
        />
      );
    case "json-minifier":
      return (
        <JsonTransformClient
          mode="minifier"
          exampleInput={tool.exampleInput}
          placeholder={tool.placeholder}
        />
      );
    case "json-viewer":
      return (
        <JsonViewerClient
          exampleInput={tool.exampleInput}
          placeholder={tool.placeholder}
        />
      );
    case "json-to-csv":
      return (
        <CsvConverterClient
          mode="json-to-csv"
          exampleInput={tool.exampleInput}
          placeholder={tool.placeholder}
        />
      );
    case "csv-to-json":
      return (
        <CsvConverterClient
          mode="csv-to-json"
          exampleInput={tool.exampleInput}
          placeholder={tool.placeholder}
        />
      );
    case "mock-json-generator":
      return (
        <MockJsonGeneratorClient
          exampleInput={tool.exampleInput}
          placeholder={tool.placeholder}
        />
      );
    case "css-gradient-generator":
      return <CssGradientClient />;
    case "color-palette-generator":
      return <ColorPaletteClient />;
    case "color-contrast-checker":
      return <ColorContrastClient />;
    case "css-box-shadow-generator":
      return <BoxShadowClient />;
    case "css-flexbox-playground":
      return <FlexboxPlaygroundClient />;
    case "css-border-radius-generator":
      return <BorderRadiusClient />;
    case "sql-formatter":
      return (
        <SqlFormatterClient
          exampleInput={tool.exampleInput}
          placeholder={tool.placeholder}
        />
      );
    case "sql-query-validator":
      return (
        <SqlValidatorClient
          exampleInput={tool.exampleInput}
          placeholder={tool.placeholder}
        />
      );
    case "sql-to-json-converter":
      return (
        <SqlToJsonClient
          exampleInput={tool.exampleInput}
          placeholder={tool.placeholder}
        />
      );
    case "sql-insert-generator":
      return (
        <SqlInsertGeneratorClient
          exampleInput={tool.exampleInput}
          placeholder={tool.placeholder}
        />
      );
    case "database-schema-visualizer":
      return <SchemaVisualizerClient />;
    case "sample-sql-data-generator":
      return <SampleSqlDataClient />;
    case "gitignore-generator":
      return <GitignoreGeneratorClient />;
    case "git-command-explorer":
      return <GitCommandExplorerClient />;
    case "cron-expression-generator":
      return <CronGeneratorClient />;
    case "unix-timestamp-converter":
      return <UnixTimestampClient exampleInput={tool.exampleInput} />;
    case "regex-tester":
      return <RegexTesterClient exampleInput={tool.exampleInput} />;
    case "hash-generator":
      return (
        <HashGeneratorClient
          exampleInput={tool.exampleInput}
          placeholder={tool.placeholder}
        />
      );
    case "uuid-generator":
      return <UuidGeneratorClient />;
    case "env-formatter":
      return <EnvFormatterClient exampleInput={tool.exampleInput} />;
    case "random-data-generator":
      return <RandomDataGeneratorClient />;
    case "html-boilerplate-generator":
      return <HtmlBoilerplateClient />;
    case "css-boilerplate-generator":
      return <CssBoilerplateClient />;
    case "javascript-boilerplate-generator":
      return <JsBoilerplateClient />;
  }
}

export default function DeveloperToolPageView({
  slug,
}: {
  slug: DeveloperToolSlug;
}) {
  const tool = getDeveloperToolBySlug(slug);
  if (!tool) {
    notFound();
  }

  const href = getToolHref(tool);
  const canonicalUrl = siteConfig.getCanonicalUrl(href);

  const breadcrumbItems = [
    { name: "Home", url: "/" },
    { name: "Developer Toolkit", url: "/developer-tools" },
    ...(tool.categoryId !== "json-data"
      ? [{ name: tool.category, url: `/developer-tools/${tool.categoryId}` }]
      : []),
    { name: tool.name, url: href },
  ];

  const breadcrumbsSchema = buildBreadcrumbSchema(breadcrumbItems, siteConfig.url);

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
      <ToolShell tool={tool}>{renderToolWorkspace(tool)}</ToolShell>
    </>
  );
}
