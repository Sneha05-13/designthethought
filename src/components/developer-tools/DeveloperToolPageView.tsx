import React from "react";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import JsonLd, { buildBreadcrumbSchema } from "@/components/seo/JsonLd";
import ToolShell from "@/components/developer-tools/ToolShell";
import {
  DeveloperToolDefinition,
  DeveloperToolSlug,
  getDeveloperToolBySlug,
  getToolHref,
} from "@/data/developerTools";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";

const JsonTransformClient = dynamic(() => import("@/components/developer-tools/JsonTransformClient"));
const JsonViewerClient = dynamic(() => import("@/components/developer-tools/JsonViewerClient"));
const CsvConverterClient = dynamic(() => import("@/components/developer-tools/CsvConverterClient"));
const MockJsonGeneratorClient = dynamic(() => import("@/components/developer-tools/MockJsonGeneratorClient"));

const CssGradientClient = dynamic(() =>
  import("@/components/developer-tools/FrontendCssToolsClient").then((m) => m.CssGradientClient)
);
const ColorPaletteClient = dynamic(() =>
  import("@/components/developer-tools/FrontendCssToolsClient").then((m) => m.ColorPaletteClient)
);
const ColorContrastClient = dynamic(() =>
  import("@/components/developer-tools/FrontendCssToolsClient").then((m) => m.ColorContrastClient)
);
const BoxShadowClient = dynamic(() =>
  import("@/components/developer-tools/FrontendCssToolsClient").then((m) => m.BoxShadowClient)
);
const FlexboxPlaygroundClient = dynamic(() =>
  import("@/components/developer-tools/FrontendCssToolsClient").then((m) => m.FlexboxPlaygroundClient)
);
const BorderRadiusClient = dynamic(() =>
  import("@/components/developer-tools/FrontendCssToolsClient").then((m) => m.BorderRadiusClient)
);

const SqlFormatterClient = dynamic(() =>
  import("@/components/developer-tools/DatabaseSqlToolsClient").then((m) => m.SqlFormatterClient)
);
const SqlValidatorClient = dynamic(() =>
  import("@/components/developer-tools/DatabaseSqlToolsClient").then((m) => m.SqlValidatorClient)
);
const SqlToJsonClient = dynamic(() =>
  import("@/components/developer-tools/DatabaseSqlToolsClient").then((m) => m.SqlToJsonClient)
);
const SqlInsertGeneratorClient = dynamic(() =>
  import("@/components/developer-tools/DatabaseSqlToolsClient").then((m) => m.SqlInsertGeneratorClient)
);
const SchemaVisualizerClient = dynamic(() =>
  import("@/components/developer-tools/DatabaseSqlToolsClient").then((m) => m.SchemaVisualizerClient)
);
const SampleSqlDataClient = dynamic(() =>
  import("@/components/developer-tools/DatabaseSqlToolsClient").then((m) => m.SampleSqlDataClient)
);

const GitignoreGeneratorClient = dynamic(() =>
  import("@/components/developer-tools/GitDevopsToolsClient").then((m) => m.GitignoreGeneratorClient)
);
const GitCommandExplorerClient = dynamic(() =>
  import("@/components/developer-tools/GitDevopsToolsClient").then((m) => m.GitCommandExplorerClient)
);
const CronGeneratorClient = dynamic(() =>
  import("@/components/developer-tools/GitDevopsToolsClient").then((m) => m.CronGeneratorClient)
);
const UnixTimestampClient = dynamic(() =>
  import("@/components/developer-tools/GitDevopsToolsClient").then((m) => m.UnixTimestampClient)
);
const RegexTesterClient = dynamic(() =>
  import("@/components/developer-tools/GitDevopsToolsClient").then((m) => m.RegexTesterClient)
);
const HashGeneratorClient = dynamic(() =>
  import("@/components/developer-tools/GitDevopsToolsClient").then((m) => m.HashGeneratorClient)
);

const UuidGeneratorClient = dynamic(() =>
  import("@/components/developer-tools/GeneratorsToolsClient").then((m) => m.UuidGeneratorClient)
);
const EnvFormatterClient = dynamic(() =>
  import("@/components/developer-tools/GeneratorsToolsClient").then((m) => m.EnvFormatterClient)
);
const RandomDataGeneratorClient = dynamic(() =>
  import("@/components/developer-tools/GeneratorsToolsClient").then((m) => m.RandomDataGeneratorClient)
);
const HtmlBoilerplateClient = dynamic(() =>
  import("@/components/developer-tools/GeneratorsToolsClient").then((m) => m.HtmlBoilerplateClient)
);
const CssBoilerplateClient = dynamic(() =>
  import("@/components/developer-tools/GeneratorsToolsClient").then((m) => m.CssBoilerplateClient)
);
const JsBoilerplateClient = dynamic(() =>
  import("@/components/developer-tools/GeneratorsToolsClient").then((m) => m.JsBoilerplateClient)
);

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

  const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: tool.name,
    description: tool.metaDescription,
    url: canonicalUrl,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    ...(tool.useCases && tool.useCases.length > 0
      ? { featureList: tool.useCases }
      : {}),
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
  };

  return (
    <>
      <JsonLd data={[breadcrumbsSchema, softwareAppSchema]} />
      <ToolShell tool={tool}>{renderToolWorkspace(tool)}</ToolShell>
    </>
  );
}
